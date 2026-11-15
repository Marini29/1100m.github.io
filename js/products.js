/*
 * Caffè 1100m — catálogo de la tienda.
 * ÚNICA FUENTE DE VERDAD: precios, fotos y textos de producto se cambian AQUÍ
 * y se actualizan solos en las tarjetas, el carrito y el mensaje de WhatsApp.
 *
 *  - Aún no hay foto de la bolsa de 250 g: por ahora usa la de 500 g (ver photos).
 *
 * Cómo editar:
 *  - Precios: números en pesos mexicanos, sin signo ni comas (ej. 225).
 *  - Notas de cata: escribe el texto entre las comillas de tastingNotes.
 *    Si lo dejas vacío ('') no se muestra nada en la página.
 *  - Los textos "es" salen en las páginas en español y los "en" en las de inglés.
 */
window.CAFFE_SHOP = {
    // Número de WhatsApp que recibe los pedidos (código de país + número, sin + ni espacios)
    whatsapp: '522731422271',
    currency: 'MXN',

    sizes: [
        { id: '250g', label: '250 g' },
        { id: '500g', label: '500 g' },
        { id: '1kg', label: '1 kg' }
    ],

    grinds: [
        { id: 'grano', es: 'Grano entero', en: 'Whole bean' },
        { id: 'espresso', es: 'Molido para espresso', en: 'Ground for espresso' },
        { id: 'moka', es: 'Molido para moka', en: 'Ground for moka pot' },
        { id: 'filtro', es: 'Molido para filtro/goteo', en: 'Ground for filter/drip' },
        { id: 'prensa', es: 'Molido para prensa francesa', en: 'Ground for French press' }
    ],

    // Información que comparten todos los cafés
    shared: {
        es: [
            '100% arábica',
            '1100–1200 m s. n. m.',
            'Cultivo bajo sombra',
            'Proceso lavado',
            'Variedades: geisha, catimor, costa rica 95, colombia y marsellesa',
            'Empaque biodegradable'
        ],
        en: [
            '100% Arabica',
            '1100–1200 m above sea level',
            'Shade-grown',
            'Washed process',
            'Varieties: geisha, catimor, costa rica 95, colombia and marsellesa',
            'Biodegradable packaging'
        ]
    },

    products: [
        {
            id: 'americano',
            name: 'Americano Blend',
            prices: { '250g': 125, '500g': 200, '1kg': 400 },
            // Ruta de la foto SIN extensión (existen .jpg y .webp de cada una)
            photos: { '250g': 'img/Product_2_', '500g': 'img/Product_2_', '1kg': 'img/Product_4_' },
            icon: 'img/icon_americano.png',
            intensity: 6,
            description: {
                es: 'Ideal para café filtrado, V60, percoladoras y cafeteras eléctricas. Mezcla equilibrada de notas frutales.',
                en: 'Ideal for filter coffee, V60, percolators and drip machines. A balanced blend with fruity notes.'
            },
            composition: { es: '100% arábica', en: '100% Arabica' },
            tastingNotes: { es: 'Notas dulces, tonos cítricos y cuerpo sedoso', en: 'Sweet notes, citrus tones and a silky body' }
        },
        {
            id: 'traditional',
            name: 'Traditional Blend',
            prices: { '250g': 125, '500g': 200, '1kg': 400 },
            photos: { '250g': 'img/Product_3_', '500g': 'img/Product_3_', '1kg': 'img/Product_6_' },
            icon: 'img/icon_traditional.png',
            intensity: 5,
            description: {
                es: 'Ideal para café de olla, AeroPress, prensa francesa y Chemex. Pensada para un café suave con acidez controlada.',
                en: 'Ideal for café de olla, AeroPress, French press and Chemex. Made for a smooth cup with gentle acidity.'
            },
            composition: { es: '100% arábica', en: '100% Arabica' },
            tastingNotes: { es: 'Notas dulces, tonos cítricos y cuerpo sedoso', en: 'Sweet notes, citrus tones and a silky body' }
        },
        {
            id: 'espresso',
            name: 'Espresso Blend',
            prices: { '250g': 125, '500g': 200, '1kg': 400 },
            photos: { '250g': 'img/Product_1__', '500g': 'img/Product_1__', '1kg': 'img/Product_5_' },
            icon: 'img/icon_espresso.png',
            intensity: 8,
            description: {
                es: 'Ideal para cafetera moka y máquinas de espresso. Notas equilibradas con sabor a chocolate.',
                en: 'Ideal for moka pots and espresso machines. Balanced notes with a chocolate flavor.'
            },
            composition: {
                es: '100% arábica · 85% tueste oscuro, 15% tueste medio',
                en: '100% Arabica · 85% dark roast, 15% medium roast'
            },
            tastingNotes: { es: 'Notas dulces, tonos cítricos y cuerpo sedoso', en: 'Sweet notes, citrus tones and a silky body' }
        },
        {
            id: 'huatusco',
            name: 'Huatusco Blend',
            prices: { '250g': 150, '500g': 225, '1kg': 450 },
            photos: { '250g': 'img/Product_7_', '500g': 'img/Product_7_', '1kg': 'img/Product_8_' },
            icon: 'img/icon_huatusco.png',
            intensity: 9,
            description: {
                es: 'Diseñada especialmente para resaltar las notas frutales y de caramelo.',
                en: 'Specially designed to bring out fruity and caramel notes.'
            },
            composition: { es: '100% arábica', en: '100% Arabica' },
            tastingNotes: { es: 'Notas dulces, tonos cítricos y cuerpo sedoso', en: 'Sweet notes, citrus tones and a silky body' }
        }
    ]
};
