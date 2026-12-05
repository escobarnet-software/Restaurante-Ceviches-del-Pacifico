/* Menú de Restaurante Ceviches del Pacífico, transcrito tal cual de su carta.
   es: nombre del platillo como aparece en la carta (siempre visible).
   en: subtítulo en inglés de la misma carta (ortografía corregida).
   d: descripción de la carta. de: su traducción al inglés (solo modo EN).
   price: precio único. options: varios precios (labels opcionales, como en la carta). */
window.MENU = [
  {
    id: 'pescados', es: 'Pescados fritos', en: 'Fresh fried fish',
    photos: ['img/platos/pescados-1.webp', 'img/platos/pescados-2.webp'],
    alt: { es: ['Pescado frito entero con ensalada, arroz y limón', 'Pescado frito cubierto de camarones y calamares'],
           en: ['Whole fried fish with salad, rice and lime', 'Fried fish topped with shrimp and calamari'] },
    items: [
      { id: 'curvina', es: 'Curvina', en: 'Corvina', options: [11, 13] },
      { id: 'boca', es: 'Boca colorada', en: 'Red snapper', options: [16, 18] },
      { id: 'deshuesado', es: 'Deshuesado', en: 'Deboned fish', price: 16.5 },
      { id: 'veracruzano', es: 'Veracruzano', en: 'Veracruz style fish', price: 17,
        d: 'Curvina frita bañada de salsa de tomate natural y camaroncillos.',
        de: 'Fried corvina topped with fresh tomato sauce and small shrimp.' },
      { id: 'relleno', es: 'Pescado relleno', en: 'Shrimp stuffed fish', price: 21,
        d: 'Relleno de camarones.', de: 'Stuffed with shrimp.' },
      { id: 'relleno-mixto', es: 'Pescado relleno mixto', en: 'Calamari and shrimp stuffed fish', price: 22,
        d: 'Relleno de camarones y calamares.', de: 'Stuffed with shrimp and calamari.' },
      { id: 'vapor', es: 'Pescado al vapor', en: 'Steamed fish', price: 17,
        d: 'Pescado boca colorada cocido al vapor, acompañado de vegetales.', de: 'Red snapper steamed and served with vegetables.' }
    ]
  },
  {
    id: 'filetes', es: 'Filetes de pescado', en: 'Fish fillet',
    photos: ['img/platos/filetes-1.webp', 'img/platos/filetes-2.webp'],
    alt: { es: ['Filete de pescado con camarones y calamares', 'Filete de pescado a la plancha con hierbas'],
           en: ['Fish fillet with shrimp and calamari', 'Grilled fish fillet with herbs'] },
    items: [
      { id: 'f-plancha', es: 'A la plancha', en: 'Grilled fish fillet', price: 13 },
      { id: 'f-ajo', es: 'Al ajo o empanizado', en: 'Garlic or breaded fish fillet', price: 13.5 },
      { id: 'f-relleno', es: 'Relleno de camarones', en: 'Shrimp stuffed fish fillet', price: 16 },
      { id: 'f-champinon', es: 'En crema con champiñón', en: 'Fish fillet with mushroom sauce', price: 14 },
      { id: 'f-jalapena', es: 'En salsa jalapeña', en: 'Fish fillet with jalapeño sauce', price: 14 },
      { id: 'f-veracruzano', es: 'Veracruzano', en: 'Veracruz style fish fillet', price: 15,
        d: 'Filete bañado de salsa de tomate natural con camarones.', de: 'Fillet topped with fresh tomato sauce and shrimp.' }
    ]
  },
  {
    id: 'sopas', es: 'Sopas y cremas', en: 'Seafood soups',
    photos: ['img/platos/sopas-1.webp', 'img/platos/sopas-2.webp'],
    alt: { es: ['Mariscada en crema con cangrejo y camarones', 'Mariscada servida en fuente con langosta'],
           en: ['Creamy seafood soup with crab and shrimp', 'Seafood soup served with lobster'] },
    items: [
      { id: 'mariscada-m', es: 'Mariscada mediana', en: 'Medium seafood soup', price: 16,
        d: 'Crema o natural.', de: 'Creamy or clear broth.' },
      { id: 'mariscada-c', es: 'Mariscada completa', en: 'Complete seafood soup', price: 22,
        d: 'Crema o natural.', de: 'Creamy or clear broth.' },
      { id: 'mariscada-e', es: 'Mariscada especial', en: 'Special seafood soup', price: 36,
        d: 'La deliciosa mariscada más 1 libra de langosta.', de: 'Our seafood soup plus one pound of lobster.' },
      { id: 'sopa-langosta', es: 'Crema o sopa de langosta', en: 'Lobster soup', price: 23 },
      { id: 'sopa-camaron', es: 'Crema o sopa de camarón', en: 'Shrimp soup', price: 18 },
      { id: 'sopa-pescado', es: 'Sopa de pescado natural', en: 'Fish soup', options: [13, 17],
        labels: { es: ['Corvina', 'Boca colorada'], en: ['Corvina', 'Red snapper'] } }
    ]
  },
  {
    id: 'langosta', es: 'Langosta', en: 'Lobster',
    photos: ['img/platos/langosta-1.webp', 'img/platos/langosta-2.webp'],
    alt: { es: ['Langosta gratinada con arroz y ensalada', 'Langosta rellena de camarones en salsa'],
           en: ['Lobster au gratin with rice and salad', 'Shrimp stuffed lobster in sauce'] },
    items: [
      { id: 'l-plancha', es: 'A la plancha', en: 'Grilled lobster', price: 23 },
      { id: 'l-ajo', es: 'Al ajo', en: 'Garlic lobster', price: 23 },
      { id: 'l-empanizada', es: 'Empanizada', en: 'Fried lobster', price: 23 },
      { id: 'l-rellena', es: 'Rellena', en: 'Lobster stuffed with shrimp', price: 28,
        d: 'Rellena de camarones.', de: 'Stuffed with shrimp.' },
      { id: 'l-gratinada', es: 'Gratinada', en: 'Gratin lobster', price: 26,
        d: 'Gratinada de queso mozzarella.', de: 'Baked with mozzarella cheese.' },
      { id: 'l-rellena-gratinada', es: 'Langosta rellena gratinada', en: 'Gratin and shrimp stuffed lobster', price: 31,
        d: 'Rellena de camarones y gratinada con queso mozzarella.', de: 'Stuffed with shrimp and baked with mozzarella.' }
    ]
  },
  {
    id: 'pastas', es: 'Pastas', en: 'Spaghetti',
    photos: ['img/platos/pastas-1.webp', 'img/platos/pastas-2.webp'],
    alt: { es: ['Espagueti con mariscos y salsa de tomate', 'Pasta cremosa con camarones'],
           en: ['Seafood spaghetti in tomato sauce', 'Creamy pasta with shrimp'] },
    items: [
      { id: 'p-frutos', es: 'Frutos del mar', en: 'Seafood pasta', price: 16,
        d: 'Deliciosa combinación de mariscos en una pasta con salsa de tomate.', de: 'A mix of seafood in pasta with tomato sauce.' },
      { id: 'p-camaron', es: 'Pasta de camarón', en: 'Shrimp pasta', price: 14,
        d: 'Exquisitos camaroncillos en pasta.', de: 'Small shrimp tossed in pasta.' },
      { id: 'p-alfredo', es: 'Pasta alfredo', en: 'Chicken alfredo pasta', price: 12,
        d: 'Deliciosa pasta cremosa con pechuga de pollo.', de: 'Creamy pasta with chicken breast.' }
    ]
  },
  {
    id: 'arroces', es: 'Arroces', en: 'Rice',
    photos: ['img/platos/arroces-1.webp', 'img/platos/arroces-2.webp'],
    alt: { es: ['Paella con langosta y camarones', 'Arroz con mariscos servido con limón'],
           en: ['Paella with lobster and shrimp', 'Seafood rice served with lime'] },
    items: [
      { id: 'a-paella', es: 'Paella', en: 'Paella', price: 18,
        d: 'Camarones, jaiba, almeja, langosta, calamares, pechuga y jamón.', de: 'Shrimp, crab, clams, lobster, calamari, chicken and ham.' },
      { id: 'a-mariscada', es: 'Arroz mariscada', en: 'Seafood rice', price: 16,
        d: 'Todos los mariscos de la mariscada en un delicioso arroz.', de: 'All the seafood of our mariscada, in rice.' },
      { id: 'a-calamares', es: 'Arroz con calamares', en: 'Calamari with rice', price: 14 },
      { id: 'a-camarones', es: 'Arroz con camarones', en: 'Shrimp with rice', price: 14 }
    ]
  },
  {
    id: 'ensaladas', es: 'Ensaladas', en: 'Salads',
    photos: ['img/platos/ensaladas-1.webp', 'img/platos/ensaladas-2.webp'],
    alt: { es: ['Arroz con mariscos y cangrejo', 'Ensalada verde con pechuga a la plancha'],
           en: ['Seafood rice with crab', 'Green salad with grilled chicken'] },
    items: [
      { id: 'e-vegana', es: 'Ensalada vegana', en: 'Veggie salad', price: 7.5 },
      { id: 'e-camarones', es: 'Ensalada con camarones', en: 'Shrimp salad', price: 14 },
      { id: 'e-cesar', es: 'Ensalada césar con pollo', en: 'Chicken salad', price: 12 },
      { id: 'e-calamares', es: 'Ensalada con calamares', en: 'Calamari salad', price: 14 },
      { id: 'e-mixta', es: 'Con calamares y camarones', en: 'Calamari and shrimp salad', price: 14.5 }
    ]
  },
  {
    id: 'mixtos', es: 'Platos mixtos', en: 'Special combinations',
    photos: ['img/platos/mixtos-1.webp', 'img/platos/mixtos-2.webp'],
    alt: { es: ['Mar y Tierra: carne asada con camarones', 'Mixto con langosta, camarones y filete'],
           en: ['Surf and turf: grilled beef with shrimp', 'Combo with lobster, shrimp and fish fillet'] },
    items: [
      { id: 'm-mar-tierra', es: 'Mar y Tierra', en: 'Beef and shrimp', price: 18,
        d: 'Carne y camarones.', de: 'Beef and shrimp.' },
      { id: 'm-mar-cielo', es: 'Mar y Cielo', en: 'Chicken and shrimp', price: 17,
        d: 'Pechuga y camarones.', de: 'Chicken breast and shrimp.' },
      { id: 'm-cielo-mar-tierra', es: 'Cielo Mar y Tierra', en: 'Chicken, shrimp and beef', price: 18,
        d: 'Pechuga, carne y camarones.', de: 'Chicken breast, beef and shrimp.' },
      { id: 'm-pacifico', es: 'Mixto del Pacífico', en: 'Lobster, shrimp and fish fillet', price: 25,
        d: 'Langosta, camarones jumbo y filete de pescado.', de: 'Lobster, jumbo shrimp and fish fillet.' }
    ]
  }
];
