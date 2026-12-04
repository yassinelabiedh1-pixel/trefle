/* ============================================================
   LA CARTE DE TREFFEL COFFEE HOUSE
   ------------------------------------------------------------
   C'est ICI que vous modifiez la carte.
   - Chaque produit a : name (fr / en), desc (fr / en), extra
     (fr / en, ligne en italique : sauce, option, supplément ;
     mettre "" s'il n'y en a pas) et price (texte libre, "" tant
     que le prix n'est pas fixé).
   - PHOTO : chaque produit cherche automatiquement sa photo dans
     images/produits/<nom-simplifié>.webp (puis .jpg, .jpeg, .png).
     La liste exacte des noms attendus est dans images/LISEZ-MOI.txt.
     Pour forcer un autre fichier : photo: "images/produits/x.jpg"
   - VIDÉO (optionnel) : ajouter au produit video: "images/produits/x.mp4"
     (muette, courte, moins de 5 Mo) ; elle joue en boucle à la place de la
     photo, qui reste l'image d'attente.
   - SANS PHOTO : photo: false (une simple ligne nom + prix).
   - PHOTO À VENIR : photo: "soon" (cadre avec « Coming soon »).
   - "layout": "plates" (grande photo au-dessus du texte).
   - NUTRITION : nutri: { kcal, prot, gluc, lip, fib } (grammes, par portion),
     d'après les fiches nutritionnelles. Sans "nutri", rien ne s'affiche.
   - "groups" : sous-parties d'un set (ex. Boissons).
   ============================================================ */

const HERO_IMAGE = "";

const UI_TEXT = {
  eyebrow:    { fr: "Coffee House", en: "Coffee House" },
  kicker:     { fr: "La carte du club", en: "The club menu" },
  footerBig1: { fr: "Une deuxième maison.", en: "A second home." },
  footerBig2: { fr: "Un refuge.", en: "A refuge." },
  creedKicker:{ fr: "Le trèfle à quatre feuilles", en: "The four-leaf clover" },
  leafSport:  { fr: "Sport", en: "Sport" },
  leafSocial: { fr: "Social", en: "Social" },
  leafWell:   { fr: "Bien-être", en: "Well-being" },
  leafJoy:    { fr: "Plaisir", en: "Pleasure" },
  labelClub:  { fr: "Le club", en: "The club" },
  labelHours: { fr: "Horaires", en: "Hours" },
  hoursDays:  { fr: "Tous les jours", en: "Every day" },
  priceNote:  { fr: "Prix en dinars (DT)", en: "Prices in dinars (DT)" },
  madeNote:   { fr: "Fait maison, chaque jour", en: "Homemade, every day" },
  setWord:    { fr: "Set", en: "Set" },
  nutriProt:  { fr: "Protéines", en: "Protein" },
  nutriGluc:  { fr: "Glucides", en: "Carbs" },
  nutriLip:   { fr: "Lipides", en: "Fat" },
  nutriFib:   { fr: "Fibres", en: "Fibre" },
  nutriNote:  { fr: "Valeurs estimées par portion", en: "Estimated values per serving" },
  themeBordeaux:{ fr: "Bordeaux", en: "Burgundy" },
  themeBeige: { fr: "Beige", en: "Beige" },
  soon:       { fr: "Coming soon", en: "Coming soon" },
};

const MENU = [
  {
    id: "brunch",
    layout: "plates",
    name: { fr: "Petits déjeuners & Brunch", en: "Breakfast & Brunch" },
    note: { fr: "Healthy, homemade & good tasting.", en: "Healthy, homemade & good tasting." },
    items: [
      {
        name: { fr: "Le Breakfast Club", en: "The Breakfast Club" },
        nutri: { kcal: 808, prot: 35.0, gluc: 51.2, lip: 51.2, fib: 6.0 },
        desc: {
          fr: "2 œufs à la coque, poulet fumé, gouta fraîche, roquette, tomates cerises, feta, fruit de saison, toasts de pain complet, confiture et beurre.",
          en: "2 soft-boiled eggs, smoked chicken, fresh gouta cheese, rocket, cherry tomatoes, feta, seasonal fruit, wholegrain toast, jam and butter.",
        },
        extra: { fr: "Extra : avocat +8 DT", en: "Extra: avocado +8 DT" },
        price: "32 DT",
      },
      {
        name: { fr: "Le Savory Club", en: "The Savory Club" },
        nutri: { kcal: 715, prot: 33.5, gluc: 31.0, lip: 51.0, fib: 3.8 },
        desc: {
          fr: "2 œufs à la coque, bacon de bœuf, gouta fraîche, roquette, tomates cerises, feta, toasts de pain complet, un filet de miel et d'huile d'olive.",
          en: "2 soft-boiled eggs, beef bacon, fresh gouta cheese, rocket, cherry tomatoes, feta, wholegrain toast, a drizzle of honey and olive oil.",
        },
        extra: { fr: "Extra : avocat +8 DT", en: "Extra: avocado +8 DT" },
        price: "25 DT",
      },
      {
        name: { fr: "Granola Bowl", en: "Granola Bowl" },
        photo: "soon",
        nutri: { kcal: 720, prot: 27.0, gluc: 67.0, lip: 37.0, fib: 9.5 },
        desc: {
          fr: "Granola maison aux graines, fruits secs, yaourt grec, fruits de saison et peanut butter.",
          en: "House-made seed granola, dried fruit, Greek yoghurt, seasonal fruit and peanut butter.",
        },
        extra: { fr: "", en: "" },
        price: "17 DT",
      },
    ],
  },
  {
    id: "bowls",
    layout: "plates",
    name: { fr: "Bowls", en: "Bowls" },
    note: { fr: "Everything is made from scratch.", en: "Everything is made from scratch." },
    items: [
      {
        name: { fr: "Sweet Mediterranean Bowl", en: "Sweet Mediterranean Bowl" },
        photo: "soon",
        nutri: { kcal: 558, prot: 17.1, gluc: 46.2, lip: 33.7, fib: 11.1 },
        desc: {
          fr: "Patate douce rôtie aux épices, roquette, houmous, feta, grenade et sauce tahini-citron.",
          en: "Spiced roasted sweet potato, rocket, hummus, feta, pomegranate and tahini-lemon sauce.",
        },
        extra: { fr: "Végétarien", en: "Vegetarian" },
        price: "22 DT",
      },
      {
        name: { fr: "Recovery Bowl", en: "Recovery Bowl" },
        photo: "soon",
        nutri: { kcal: 468, prot: 34.8, gluc: 50.2, lip: 12.8, fib: 8.1 },
        desc: {
          fr: "Poulet basse température, kimchi de salade romaine, couscous complet, tomates cerises, concombre, oignon, vinaigrette maison.",
          en: "Slow-cooked chicken, romaine kimchi, wholegrain couscous, cherry tomatoes, cucumber, onion, house dressing.",
        },
        extra: { fr: "", en: "" },
        price: "25 DT",
      },
      {
        name: { fr: "Dragon Eyes Rice", en: "Dragon Eyes Rice" },
        photo: "soon",
        nutri: { kcal: 540, prot: 15.0, gluc: 62.7, lip: 28.0, fib: 8.0 },
        desc: {
          fr: "Deux œufs mollets marinés Mayak, riz vinaigré, salade de concombre Sunomono, oignon et sésame.",
          en: "Two Mayak-marinated soft eggs, vinegared rice, Sunomono cucumber salad, onion and sesame.",
        },
        extra: { fr: "Végétarien · Extra : avocat +8 DT", en: "Vegetarian · Extra: avocado +8 DT" },
        price: "30 DT",
      },
      {
        name: { fr: "Chickpea Salad", en: "Chickpea Salad" },
        nutri: { kcal: 288, prot: 22.2, gluc: 21.8, lip: 10.7, fib: 8.4 },
        photo: "images/produits/chickpea-salad-bowl.webp",
        desc: {
          fr: "Pois chiches, roquette, tomates cerises, poulet fumé, oignons pickles, chips de pita croustillants, sauce tahini-citron.",
          en: "Chickpeas, rocket, cherry tomatoes, smoked chicken, pickled onion, crispy pita chips, tahini-lemon sauce.",
        },
        extra: { fr: "", en: "" },
        price: "24 DT",
      },
    ],
  },
  {
    id: "wraps",
    layout: "plates",
    name: { fr: "Wraps & Salades", en: "Wraps & Salads" },
    note: { fr: "", en: "" },
    items: [
      {
        name: { fr: "Wrap Thon", en: "Tuna Wrap" },
        desc: {
          fr: "Thon savoureux, laitue, tomates et sauce au fromage légère, roulés en tortilla.",
          en: "Savoury tuna, lettuce, tomatoes and a light cheese sauce, rolled in a tortilla.",
        },
        extra: { fr: "", en: "" },
        price: "14 DT",
      },
      {
        name: { fr: "Wrap Jambon", en: "Ham Wrap" },
        desc: {
          fr: "Jambon de dinde, fromage scamorza fumé, laitue, tomates et une sauce au fromage légère, roulés en tortilla.",
          en: "Turkey ham, smoked scamorza cheese, lettuce, tomatoes and a light cheese sauce, rolled in a tortilla.",
        },
        extra: { fr: "", en: "" },
        price: "15 DT",
      },
      {
        name: { fr: "Salade Classique", en: "Classic Salad" },
        nutri: { kcal: 225, prot: 6.8, gluc: 8.2, lip: 18.4, fib: 4.2 },
        desc: {
          fr: "Chicorée, romaine, roquette, tomates cerises, pickles.",
          en: "Chicory, romaine, rocket, cherry tomatoes, pickles.",
        },
        extra: { fr: "", en: "" },
        price: "10 DT",
      },
      {
        name: { fr: "Sardines & Houmous", en: "Sardines & Hummus" },
        nutri: { kcal: 551, prot: 25.5, gluc: 11.1, lip: 44.8, fib: 5.5 },
        photo: "images/produits/sardines-houmous-mediterranean.webp",
        desc: {
          fr: "Sardines marinées, houmous, roquette, tomates cerises, huile d'olive et citron, avec deux tranches de pain complet toasté.",
          en: "Marinated sardines, hummus, rocket, cherry tomatoes, olive oil and lemon, with two slices of toasted wholegrain bread.",
        },
        extra: { fr: "Mediterranean", en: "Mediterranean" },
        price: "25 DT",
      },
    ],
  },
  {
    id: "snacking",
    layout: "plates",
    name: { fr: "Snacking", en: "Snacking" },
    note: { fr: "", en: "" },
    items: [
      {
        name: { fr: "Tuna Club Sando", en: "Tuna Club Sando" },
        photo: "images/produits/tuna-melt.webp",
        desc: {
          fr: "Pain rustique de campagne, thon, mozzarella fondante, mayonnaise maison et roquette fraîche.",
          en: "Rustic country bread, tuna, melted mozzarella, house mayonnaise and fresh rocket.",
        },
        extra: { fr: "", en: "" },
        price: "15 DT",
      },
      {
        name: { fr: "Chicken Club Sando", en: "Chicken Club Sando" },
        photo: "images/produits/chicken-sando.webp",
        desc: {
          fr: "Pain rustique de campagne, aïoli, gruyère, roquette et poulet fumé.",
          en: "Rustic country bread, aioli, gruyère, rocket and smoked chicken.",
        },
        extra: { fr: "", en: "" },
        price: "14 DT",
      },
      {
        name: { fr: "Tortilla Espagnole", en: "Spanish Tortilla" },
        photo: "images/produits/pincho-de-tortilla-feta.webp",
        desc: {
          fr: "Pommes de terre, oignons caramélisés, œufs et feta, servie avec une sauce aïoli.",
          en: "Potatoes, caramelised onions, eggs and feta, served with aioli.",
        },
        extra: { fr: "", en: "" },
        price: "12 DT",
      },
    ],
  },
  {
    id: "sweets",
    layout: "plates",
    name: { fr: "Sweets & Desserts", en: "Sweets & Desserts" },
    note: { fr: "", en: "" },
    items: [
      {
        name: { fr: "Cookie de Saison", en: "Seasonal Cookie" },
        desc: {
          fr: "Cookie artisanal.",
          en: "Artisan cookie.",
        },
        extra: { fr: "", en: "" },
        price: "10 DT",
      },
      {
        name: { fr: "Carrot Cake Sans Gluten", en: "Gluten-Free Carrot Cake" },
        photo: "images/produits/carrot-cake-artisanal.webp",
        desc: {
          fr: "Carottes, noix, cannelle, glaçage crémeux au fromage blanc et au miel.",
          en: "Carrots, walnuts, cinnamon, creamy fromage blanc and honey frosting.",
        },
        extra: { fr: "", en: "" },
        price: "13 DT",
      },
      {
        name: { fr: "Fondant au Chocolat", en: "Chocolate Fondant" },
        desc: {
          fr: "Chocolat noir intense 70 %, pur beurre et sucre de canne biologique.",
          en: "Intense 70% dark chocolate, pure butter and organic cane sugar.",
        },
        extra: { fr: "", en: "" },
        price: "14 DT",
      },
      {
        name: { fr: "Mousse au Chocolat Protéinée", en: "Protein Chocolate Mousse" },
        desc: {
          fr: "Chocolat intense 70 %, sans sucre ajouté.",
          en: "Intense 70% chocolate, no added sugar.",
        },
        extra: { fr: "", en: "" },
        price: "12 DT",
      },
      {
        name: { fr: "Basque Cheesecake", en: "Basque Cheesecake" },
        desc: {
          fr: "Fromage frais, vanille et zeste de citron, accompagné d'un coulis de fraises maison.",
          en: "Fresh cheese, vanilla and lemon zest, with a house-made strawberry coulis.",
        },
        extra: { fr: "Nouveau", en: "New" },
        price: "14 DT",
      },
    ],
  },
  {
    id: "boissons",
    layout: "plates",
    name: { fr: "Boissons & Créations", en: "Drinks & Creations" },
    note: { fr: "", en: "" },
    groups: [
      {
        title: { fr: "Craft Coffee & Matcha", en: "Craft Coffee & Matcha" },
        note: {
          fr: "Sirops maison au sucre de canne · Prix : chaud / glacé · Extra shot espresso +2 DT · Lait végétal +4 DT",
          en: "House-made cane sugar syrups · Prices: hot / iced · Extra espresso shot +2 DT · Plant-based milk +4 DT",
        },
        items: [
          { name: { fr: "Espresso", en: "Espresso" }, photo: false, desc: { fr: "", en: "" }, extra: { fr: "", en: "" }, price: "5 DT" },
          { name: { fr: "Capucin", en: "Capucin" }, photo: false, desc: { fr: "", en: "" }, extra: { fr: "", en: "" }, price: "7 DT" },
          { name: { fr: "Americano", en: "Americano" }, photo: false, desc: { fr: "", en: "" }, extra: { fr: "", en: "" }, price: "6 / 8 DT" },
          { name: { fr: "Latte", en: "Latte" }, desc: { fr: "", en: "" }, extra: { fr: "", en: "" }, price: "8 / 10 DT" },
          { name: { fr: "Vanilla Latte", en: "Vanilla Latte" }, photo: false, desc: { fr: "Préparé avec notre sirop maison infusé à la gousse de vanille.", en: "Made with our house syrup infused with real vanilla pods." }, extra: { fr: "", en: "" }, price: "12 / 14 DT" },
          { name: { fr: "Cappuccino", en: "Cappuccino" }, photo: false, desc: { fr: "", en: "" }, extra: { fr: "", en: "" }, price: "8 / 10 DT" },
          { name: { fr: "Flat White", en: "Flat White" }, photo: false, desc: { fr: "", en: "" }, extra: { fr: "", en: "" }, price: "8 / 10 DT" },
          { name: { fr: "Chocolat au Lait", en: "Milk Chocolate" }, photo: false, desc: { fr: "", en: "" }, extra: { fr: "", en: "" }, price: "8 DT" },
          { name: { fr: "Matcha Latte", en: "Matcha Latte" }, photo: false, desc: { fr: "", en: "" }, extra: { fr: "", en: "" }, price: "14 / 15 DT" },
          { name: { fr: "Vanilla Matcha Latte", en: "Vanilla Matcha Latte" }, photo: false, desc: { fr: "Préparé avec notre sirop maison infusé à la gousse de vanille.", en: "Made with our house syrup infused with real vanilla pods." }, extra: { fr: "", en: "" }, price: "16 / 18 DT" },
          { name: { fr: "Honey Matcha", en: "Honey Matcha" }, photo: "images/produits/matcha-glace-vanille.webp", desc: { fr: "", en: "" }, extra: { fr: "", en: "" }, price: "14 / 16 DT" },
          { name: { fr: "Strawberry Matcha", en: "Strawberry Matcha" }, photo: "images/produits/matcha-glace-fraise.webp", desc: { fr: "", en: "" }, extra: { fr: "", en: "" }, price: "16 DT" },
        ],
      },
      {
        title: { fr: "Jus & Infusions", en: "Juices & Infusions" },
        note: { fr: "", en: "" },
        items: [
          { name: { fr: "Jus de Grenade", en: "Pomegranate Juice" }, photo: false, desc: { fr: "Jus frais de grenade pressée.", en: "Freshly pressed pomegranate juice." }, extra: { fr: "", en: "" }, price: "12 DT" },
          { name: { fr: "Jus d'Orange", en: "Orange Juice" }, photo: false, desc: { fr: "Jus d'orange fraîchement pressé.", en: "Freshly squeezed orange juice." }, extra: { fr: "", en: "" }, price: "8 DT" },
          { name: { fr: "Bissap", en: "Bissap" }, photo: false, desc: { fr: "Infusion maison de fleurs d'hibiscus, ananas, cannelle et menthe fraîche.", en: "House hibiscus flower infusion with pineapple, cinnamon and fresh mint." }, extra: { fr: "", en: "" }, price: "12 DT" },
          { name: { fr: "Chai Latte", en: "Chai Latte" }, photo: false, desc: { fr: "Thé noir infusé aux épices & lait.", en: "Spiced black tea & milk." }, extra: { fr: "", en: "" }, price: "14 DT" },
          { name: { fr: "Thé Infusion", en: "Tea Infusion" }, photo: false, desc: { fr: "", en: "" }, extra: { fr: "", en: "" }, price: "5 DT" },
        ],
      },
    ],
  },
];
