#!/usr/bin/env bash
# Optimiza el video de portada (reel de @cevichesdelpacifico) para la web.
# Uso:  bash herramientas/optimizar-video.sh ruta/al/reel.mp4 [carpeta-salida] [segundos]
#       segundos: duración final (por defecto 87, el primer 1:27 del reel; 0 = completo)
# Salida (por defecto site/): video/malecon.mp4 (720 px, computadora), video/malecon-540.mp4 (celular),
#                             video/malecon.webm (solo si pesa menos),
#                             img/video/malecon-poster.webp y -480.webp
# - Sin audio (-an): el video de portada siempre va silenciado.
# - Misma resolución del original (máx. 720 px de ancho, nunca se agranda).
# - MP4 H.264 con faststart: empieza a reproducirse mientras descarga.
# - WebM VP9 en dos pasadas: ~40% más liviano con la misma calidad visual.
set -euo pipefail

IN="${1:?Indique el archivo de video: bash herramientas/optimizar-video.sh reel.mp4}"
OUT="${2:-$(dirname "$0")/../site}"
DUR="${3:-87}"
CUT=(); [ "$DUR" != "0" ] && CUT=(-t "$DUR")
mkdir -p "$OUT/video" "$OUT/img/video"
TMP="$(mktemp -d)"
trap 'rm -r -- "$TMP"' EXIT

# Ancho: el del original, con tope de 720 px; alto par.
SCALE="scale='min(720,iw)':-2:flags=lanczos"
# Franjas negras: el reel trae el video horizontal dentro de un cuadro vertical
# con negro arriba y abajo. cropdetect mide el área con imagen en varios puntos
# del video y se usa el recorte más repetido; el negro no llega a la web.
CROP="$(ffmpeg -hide_banner -i "$IN" -vf "fps=1,cropdetect=limit=24:round=2:reset=0" -an -f null - 2>&1 \
  | grep -o 'crop=[0-9]*:[0-9]*:[0-9]*:[0-9]*' | sort | uniq -c | sort -rn | head -n1 | awk '{print $2}')"
if [ -n "$CROP" ]; then
  echo "→ Recorte de franjas negras: $CROP"
  VF="$CROP,$SCALE"
else
  VF="$SCALE"
fi

echo "→ MP4 (H.264, sin audio, faststart)…"
ffmpeg -y -hide_banner -loglevel error -i "$IN" "${CUT[@]}" -an -vf "$VF" \
  -c:v libx264 -preset veryslow -crf 27 -maxrate 1100k -bufsize 2200k -profile:v high -level 4.0 -pix_fmt yuv420p \
  -g 60 -movflags +faststart "$OUT/video/malecon.mp4"

echo "→ MP4 para celular (540 px, más liviano)…"
ffmpeg -y -hide_banner -loglevel error -i "$IN" "${CUT[@]}" -an -vf "${VF/720/540}" \
  -c:v libx264 -preset veryslow -crf 29 -maxrate 600k -bufsize 1200k -profile:v high -level 4.0 -pix_fmt yuv420p \
  -g 60 -movflags +faststart "$OUT/video/malecon-540.mp4"

echo "→ WebM (VP9, dos pasadas)…"
ffmpeg -y -hide_banner -loglevel error -i "$IN" "${CUT[@]}" -an -vf "$VF" \
  -c:v libvpx-vp9 -b:v 700k -crf 36 -row-mt 1 -tile-columns 2 -g 60 \
  -deadline good -cpu-used 1 -pass 1 -passlogfile "$TMP/vp9" -f webm /dev/null
ffmpeg -y -hide_banner -loglevel error -i "$IN" "${CUT[@]}" -an -vf "$VF" \
  -c:v libvpx-vp9 -b:v 700k -crf 36 -row-mt 1 -tile-columns 2 -g 60 \
  -deadline good -cpu-used 1 -pass 2 -passlogfile "$TMP/vp9" "$OUT/video/malecon.webm"

echo "→ Póster (primer cuadro, igual al inicio del video)…"
ffmpeg -y -hide_banner -loglevel error -i "$IN" -frames:v 1 -vf "$VF" -c:v libwebp -quality 82 "$OUT/img/video/malecon-poster.webp"
ffmpeg -y -hide_banner -loglevel error -i "$IN" -frames:v 1 -vf "${VF/720/480}" -c:v libwebp -quality 80 "$OUT/img/video/malecon-poster-480.webp"

# Si el WebM no ahorra peso frente al MP4, se descarta (el navegador usa el MP4).
if [ "$(stat -c%s "$OUT/video/malecon.webm")" -ge "$(stat -c%s "$OUT/video/malecon.mp4")" ]; then
  echo "→ El WebM pesa más que el MP4: se descarta y queda solo el MP4."
  rm -f -- "$OUT/video/malecon.webm"
fi

echo
echo "Listo:"
ls -lh "$OUT/video" "$OUT/img/video" | grep -E 'malecon'
