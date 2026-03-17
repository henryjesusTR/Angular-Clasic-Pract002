import  ProductModel  from "../model/products.model";

export const productsListMocks: ProductModel[] = [
    {
        id: 1,
        name: 'Laptop',
        category: 'Tecnología',
        price: 4500,
        discount: 15,
        description: 'Laptop de alta gama, con disco SSD de 1TB y 16GB de RAM'
    },
    {
        id: 2,
        name: 'Smartphone 5G',
        category: 'Tecnología',
        price: 2200,
        discount: 10,
        description: 'Teléfono con pantalla AMOLED, 256GB de almacenamiento y cámara de 50MP'
    },
    {
        id: 3,
        name: 'Audífonos Inalámbricos',
        category: 'Tecnología',
        price: 380,
        discount: 0,
        description: 'Audífonos con cancelación de ruido y batería de hasta 30 horas'
    },
    {
        id: 4,
        name: 'Monitor 27 Pulgadas',
        category: 'Tecnología',
        price: 950,
        discount: null, // null
        description: 'Monitor IPS Full HD ideal para trabajo y entretenimiento'
    },
    {
        id: 5,
        name: 'Teclado Mecánico',
        category: 'Tecnología',
        price: 320,
        discount: 0, // cero
        description: 'Teclado RGB con switches azules y estructura de aluminio'
    },
    {
        id: 6,
        name: 'Mouse Gamer',
        category: 'Tecnología',
        price: 210,
        discount: 5,
        description: 'Mouse ergonómico con sensor óptico de alta precisión y 7 botones programables'
    },
    {
        id: 7,
        name: 'Tablet 10 Pulgadas',
        category: 'Tecnología',
        price: 1450,
        discount: 12,
        description: 'Tablet con pantalla de alta resolución y batería para todo el día'
    },
    {
        id: 8,
        name: 'Smartwatch Deportivo',
        category: 'Tecnología',
        price: 690,
        discount: 0,
        description: 'Reloj inteligente con monitoreo cardíaco, GPS y resistencia al agua'
    },
    {
        id: 9,
        name: 'Bicicleta de Montaña',
        category: 'Deporte',
        price: 1800,
        discount: 18,
        description: 'Bicicleta con cuadro de aluminio, 21 velocidades y frenos de disco'
    },
    {
        id: 10,
        name: 'Balón de Fútbol Profesional',
        category: 'Deporte',
        price: 120,
        discount: 0,
        description: 'Balón cosido a mano con cubierta resistente para césped natural y sintético'
    },
    {
        id: 11,
        name: 'Mancuernas Ajustables',
        category: 'Deporte',
        price: 560,
        // discount no está -> undefined
        description: 'Set de mancuernas ajustables de 2kg a 20kg para entrenamiento en casa'
    },
    {
        id: 12,
        name: 'Colchoneta de Yoga',
        category: 'Deporte',
        price: 95,
        discount: 0,
        description: 'Colchoneta antideslizante de alta densidad para yoga y pilates'
    },
    {
        id: 13,
        name: 'Zapatillas Running',
        category: 'Deporte',
        price: 340,
        discount: 10,
        description: 'Zapatillas ligeras con amortiguación para entrenamientos de larga distancia'
    },
    {
        id: 14,
        name: 'Raqueta de Tenis',
        category: 'Deporte',
        price: 470,
        discount: 0,
        description: 'Raqueta de grafito con excelente control y potencia para nivel intermedio'
    },
    {
        id: 15,
        name: 'Guantes de Boxeo',
        category: 'Deporte',
        price: 180,
        discount: 25,
        description: 'Guantes acolchados de 12 oz para entrenamiento y sparring'
    }
];