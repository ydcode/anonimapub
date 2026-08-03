/* ============================================================
   ANÓNIMO COCINA & BAR — Datos del menú
   Extraído de la carta oficial. Editable: cambia textos/precios
   aquí y se reflejan automáticamente en el sitio.
   ============================================================ */

const MENU_DATA = [
  {
    id: "entradas",
    label: "Entradas",
    items: [
      { name: "Ceviche Baranoa", price: "$37.000", desc: "Ceviche de chicharrón (200 gr), ralladura de mango tommy y salsa anónimo." },
      { name: "Choripán", price: "$23.000", desc: "Chorizo argentino, chimichurri anónimo, queso mozzarella y pan fresco." },
      { name: "Canasticas de Patacón", price: "$27.000", desc: "Crujientes canastas de plátano verde rellenas con carne molida especial (140 gr), suero costeño, queso y vegetales frescos." },
      { name: "Trilogía de Burgers", price: "$35.000", desc: "Selecciona 3 mini burgers." }
    ]
  },
  {
    id: "fuertes",
    label: "Fuertes",
    items: [
      { name: "New York Steak", price: "$55.000", desc: "New York Steak (250 gr), vino blanco, mantequilla clarificada, tomillo y ajo asado. Acompañado de papa en casco." },
      { name: "Punta de Lomo", price: "$55.000", desc: "Lomo fino (250 gr), queso azul, cebolla caramelizada y papa en casco." },
      { name: "Milanesa de Pollo", price: "$37.000", desc: "Milanesa de pollo clásica, acompañada de papas fritas." },
      { name: "Costilla BBQ", price: "$47.000", desc: "Costillas cocinadas a fuego lento (500 gr), en salsa de barbacoa artesanal. Acompañado de papas casco." },
      { name: "Picanha Anónima", price: "$79.000", desc: "Jugosa picanha (350 gr) con vegetales salteados, papa criolla y un toque de chimichurri casero." },
      { name: "Mazorcada Anónimo", price: "$37.000", desc: "Maíz tierno desgranado, queso derretido, carne (120 gr) y pollo a la parrilla (120 gr), cubierto con queso costeño en polvo y tajín." },
      { name: "Churrasco de Pollo", price: "$40.000", desc: "Corte grueso de pechuga a la parrilla (250 gr) con chimichurri. Acompañado de papas fritas." },
      { name: "Picada Anónima", price: "$95.000", desc: "Tetafula (200 gr), filete de pechuga (200 gr), chicharrón (170 gr), chorizo y papa casco (260 gr)." },
      { name: "Arroz de Mariscos", price: "$53.000", desc: "Sabroso arroz de coco fusionado con mariscos." },
      { name: "Arroz de Camarón", price: "$48.000", desc: "Sabroso arroz fusionado con camarones." },
      { name: "Arroz con Pollo", price: "$32.000", desc: "Sabroso arroz fusionado con pollo." }
    ]
  },
  {
    id: "pastas-mar",
    label: "Pastas & Mar",
    items: [
      { name: "Pastas con Pollo al Pesto", price: "$39.000", desc: "Pasta penne acompañada de salsa al pesto." },
      { name: "Pastas con Pollo Alfredo", price: "$39.000", desc: "Pasta penne, acompañado de pollo en salsa alfredo." },
      { name: "Pastas con Camarón", price: "$47.000", desc: "Pasta penne acompañado de camarones en salsa." },
      { name: "Pulpo a la Brasa", price: "$58.000", desc: "Pulpo a la parrilla (120 gr), chimichurri sobre cama de patacón rallado, emulsión de aguacate y salsa anónimo.", featured: true },
      { name: "Salmón", price: "$62.000", desc: "Salmón a la parrilla (250 gr) cubierto con mantequilla al ajillo sobre puré de papas." },
      { name: "Salmón Caribe", price: "$62.000", desc: "Filete de salmón (250 gr), patacones crocantes, acompañado de cremoso salteado caribeño con aguacate y vegetales frescos." }
    ]
  },
  {
    id: "burgers",
    label: "Burgers",
    items: [
      { name: "Anónimo Burger", price: "$47.000", desc: "Pan brioche, sellado a la parrilla con doble carne black angus, queso Filadelfia y confitura de pimentones, salsa chipotle de tamarindo. Acompañado con papas fritas.", featured: true },
      { name: "Quillera", price: "$37.000", desc: "Pan de papa, carne black angus a la parrilla (125 gr), con mezcla de chuzo desgranado. Acompañado de papas fritas." },
      { name: "La Vallenata", price: "$37.000", desc: "Pan de papa, carne black angus a la parrilla (125 gr) cubierta de queso costeño, polvo de carne molida, cebolla caramelizada y salsa de Old Parr." },
      { name: "La Costeña", price: "$37.000", desc: "Pan brioche, carne black angus a la parrilla (125 gr), cebolla caramelizada en vino tinto, queso mozzarella, chip de plátano verde, dip de queso costeño con suero y mermelada de tomate cherry." },
      { name: "Reina Guajira", price: "$37.000", desc: "Pan de papa, carne black angus a la parrilla (125 gr) cubierta con galleta de queso costeño, pulled de chivo guajiro (70 gr), cebolla crispy y salsa anónimo." },
      { name: "Cheese Burger", price: "$37.000", desc: "Pan de papa, carne black angus (125 gr), queso americano, mostaza, salsa de tomate y vegetales frescos." },
      { name: "Bacon Cheese", price: "$37.000", desc: "Pan de papa, carne black angus (125 gr), tocineta, queso americano y salsa anónimo." },
      { name: "Crispy Onion", price: "$37.000", desc: "Pan de papa, carne black angus (125 gr), tocineta, queso americano, cebolla caramelizada y crispy." },
      { name: "Chicken Burger", price: "$37.000", desc: "Pan brioche, filete de pechuga (100 gr), queso cheddar, aguacate, espinaca, tomate chonto y papas fritas." }
    ]
  },
  {
    id: "lunch",
    label: "Lunch Time",
    intro: "Menú de almuerzos de lunes a viernes por solo $25.000. Incluye sopa y bebida.",
    items: [
      { name: "Opción de proteína", price: "", desc: "Pollo en salsa blanca · Cerdo en salsa BBQ · Pechuga salteada con vegetales · Pescado apanado · Carne salteada con vegetales." },
      { name: "Opción de acompañante", price: "", desc: "Arroz · Puré de papas · Papita frita." },
      { name: "Opción de bebida", price: "", desc: "Agua (250 ml) · Agua de manzana (250 ml)." },
      { name: "Ensalada", price: "", desc: "Ensalada gourmet." }
    ]
  },
  {
    id: "postres",
    label: "Infantil & Postres",
    items: [
      { name: "2 Minicheese Burger con papitas", price: "$15.900", desc: "Menú infantil." },
      { name: "Nuggets de pollo", price: "$15.900", desc: "Con papas a la francesa y miel mostaza." },
      { name: "Trufa de Chocolate", price: "$18.000", desc: "Postre insignia de la casa.", featured: true }
    ]
  },
  {
    id: "bebidas",
    label: "Bebidas",
    groups: [
      {
        title: "Sodas",
        note: "Todas las sodas a $15.900",
        items: [
          { name: "Frutos Rojos" }, { name: "Yellow" }, { name: "Lyche Hierba Buena" },
          { name: "Corozo" }, { name: "Tamarindo" }, { name: "Cereza" }
        ]
      },
      {
        title: "Jugos y Limonadas",
        note: "$15.900 cada una",
        items: [
          { name: "Ayahuasca" }, { name: "¿Seré esa?" }, { name: "De Fresa" },
          { name: "Hierba Buena" }, { name: "Corozoom" }, { name: "Lem-on" }, { name: "Coconut Lemon" }
        ]
      },
      {
        title: "Gaseosas & Otras",
        items: [
          { name: "Té Hatsu 400 ml", price: "$9.900" },
          { name: "Gatorade", price: "$10.000" },
          { name: "Agua con gas Manantial", price: "$7.000" },
          { name: "Coca-Cola Zero", price: "$7.000" },
          { name: "Coca-Cola", price: "$7.000" },
          { name: "Michelada", price: "$3.000" },
          { name: "Bretaña", price: "$7.000" },
          { name: "Schweppes", price: "$7.000" },
          { name: "Kola Román", price: "$7.000" },
          { name: "Sprite", price: "$7.000" }
        ]
      }
    ]
  },
  {
    id: "cocteles",
    label: "Cócteles",
    groups: [
      {
        title: "Margaritas",
        items: [
          { name: "Tradicional", price: "$29.900" }, { name: "Corozo", price: "$29.900" },
          { name: "Maracuyá", price: "$29.900" }, { name: "Fresa", price: "$29.900" }
        ]
      },
      {
        title: "Mojitos",
        items: [
          { name: "Tradicional", price: "$32.000" }, { name: "Corozo", price: "$32.000" },
          { name: "Maracublack", price: "$32.000" }
        ]
      },
      {
        title: "Clásicos",
        items: [
          { name: "Gin Tonic Tradicional", price: "$35.000" },
          { name: "Moscow Mule", price: "$35.000" },
          { name: "Cuba Libre", price: "$35.000" }
        ]
      },
      {
        title: "Exclusivo Anónima",
        note: "Cócteles de autor que llevarán tus sentidos al siguiente nivel.",
        items: [
          { name: "Mexiteq", price: "$30.000" }, { name: "Fresvok", price: "$30.000" },
          { name: "Ron pa' todo el mundo", price: "$30.000" }, { name: "Guaro Sex", price: "$30.000" }
        ]
      }
    ]
  },
  {
    id: "cervezas",
    label: "Cervezas",
    items: [
      { name: "Heineken", price: "$15.000" }, { name: "BBC", price: "$12.000" },
      { name: "Stella Artois", price: "$15.000" }, { name: "Corona", price: "$15.000" },
      { name: "Águila", price: "$12.000" }, { name: "Club Dorada", price: "$15.000" },
      { name: "Smirnoff Green Apple", price: "$20.000" }
    ]
  },
  {
    id: "vinos",
    label: "Vinos & Champañas",
    groups: [
      {
        title: "Vinos",
        items: [
          { name: "Casillero del Diablo", price: "$154.000", desc: "Tinto o rosa." },
          { name: "El Enemigo Malbec", price: "$320.000" },
          { name: "Finca Las Moras", price: "$130.000", desc: "Tinto, blanco o rosa." },
          { name: "Finca Las Moras Black", price: "$220.000" },
          { name: "Copa de Sangría", price: "$28.000", desc: "Tinto verano o sangría rosada." },
          { name: "Jarra de Sangría", price: "$120.000", desc: "Tinta, blanca o anónimo." }
        ]
      },
      {
        title: "Champañas",
        items: [
          { name: "Moët & Chandon Rosé", price: "$700.000" },
          { name: "Moët & Chandon Ice", price: "$850.000" },
          { name: "Moët & Chandon Brut", price: "$680.000" },
          { name: "JP Chenet Blanca", price: "$150.000" },
          { name: "JP Chenet Rosé", price: "$150.000" },
          { name: "André", price: "$150.000" },
          { name: "Viuda de Clico", price: "$1.000.000" },
          { name: "Dom Pérignon Blanc", price: "$2.500.000" }
        ]
      }
    ]
  },
  {
    id: "licores",
    label: "Licores & Whiskey",
    groups: [
      {
        title: "Licores",
        items: [
          { name: "Macallan 12 Años", price: "$700.000", desc: "Shot $53.900" },
          { name: "Ron Zacapa", price: "$345.000" },
          { name: "Vodka Original 700", price: "$190.000" },
          { name: "Vodka Lulo 700", price: "$120.000" },
          { name: "Tanquera London", price: "$270.000" },
          { name: "Gordons 700", price: "$225.000" },
          { name: "Baileys", price: "$190.000" },
          { name: "Aguardiente Costeño", price: "$200.000" },
          { name: "Aguardiente Antioqueño", price: "$200.000" }
        ]
      },
      {
        title: "Whiskey",
        items: [
          { name: "Old Parr 750", price: "$350.000", desc: "Shot $26.900" },
          { name: "Old Parr 18 Años", price: "$500.000", desc: "Shot $38.900" },
          { name: "Singleton 12", price: "$380.000", desc: "Shot $29.900" },
          { name: "Caldas 8 Años", price: "$180.000" },
          { name: "Jhonnie Walker Black 700", price: "$320.000" },
          { name: "Jhonnie Walker Doubleblack 700", price: "$330.000" },
          { name: "Jhonnie Walker Blue", price: "$1.500.000" },
          { name: "Sello Rojo 700", price: "$190.000" },
          { name: "Buchanas Master 750", price: "$380.000", desc: "Shot $29.900" },
          { name: "Buchanas Deluxe 750", price: "$325.000" },
          { name: "Buchanas 18 Años", price: "$600.000", desc: "Shot $46.900" }
        ]
      }
    ]
  },
  {
    id: "tequilas",
    label: "Tequilas",
    items: [
      { name: "Don Julio 70", price: "$500.000", desc: "Shot $58.900" },
      { name: "Don Julio Blanco", price: "$380.000" },
      { name: "Don Julio Reposado", price: "$410.000" },
      { name: "Don Julio Añejo", price: "$440.000" },
      { name: "Tequila 1800", price: "$450.000" },
      { name: "Tequila 1800 Silver", price: "$300.000" },
      { name: "Tequila 1800 Reposado", price: "$450.000" },
      { name: "Tequila 1800 Cristalino", price: "$650.000" },
      { name: "José Cuervo", price: "$250.000" }
    ]
  }
];

/* ==== Reseñas representativas (basadas en la reputación y temas
   reales del restaurante: ambiente, celebraciones, coctelería,
   cocina de autor). Edítalas o reemplázalas por reseñas reales
   de Google/Instagram cuando gustes. ==== */
const REVIEWS_DATA = [
  { name: "María F.", initial: "M", rating: 5, text: "El ambiente es espectacular para una celebración. La picada anónima y los cócteles de autor no decepcionan — volveremos seguro." },
  { name: "Carlos R.", initial: "C", rating: 5, text: "La Anónimo Burger es de otro nivel. Buen servicio, buena música y una carta de licores impresionante." },
  { name: "Daniela P.", initial: "D", rating: 5, text: "Fuimos a celebrar un cumpleaños y la atención fue excelente de principio a fin. El pulpo a la brasa, una locura." },
  { name: "Andrés G.", initial: "A", rating: 4, text: "Gran variedad en coctelería, ideal para una noche entre amigos. La zona gastronómica le queda perfecta a este lugar." },
  { name: "Valentina S.", initial: "V", rating: 5, text: "Cocina de autor con sabor caribeño de verdad. El servicio se nota cuidado en cada detalle, desde la mesa hasta el trago." }
];
