export const beardOils = [
  {
    id: 1,
    slug: "the-third-half-oil",
    name: "The Third Half",
    type: "Beard Oil",
    notes: "Lemon, Sweet Orange & Lavender",
    desc: "Bright, clean, and soothing. The perfect post-match recovery blend.",
    price: 18,
    image: "/api/media/assets/Third-Half.png",
    details: "Crafted for the moments after the final whistle, The Third Half is our most refreshing blend. The citrus top notes of Lemon and Sweet Orange provide an immediate pick-me-up, while the Lavender undertones soothe the skin and mind.",
    ingredients: "Jojoba Oil, Grapeseed Oil, Sweet Almond Oil, Vitamin E, Lemon Essential Oil, Sweet Orange Essential Oil, Lavender Essential Oil.",
    usage: "Apply 3-5 drops to the palm of your hand and massage into a clean, damp beard. Comb through to distribute evenly.",
    reviews: [
      { id: 1, author: "Gareth D.", rating: 5, date: "April 20, 2026", comment: "The perfect pick-me-up after a Saturday match. Scent is clean and doesn't linger too heavily." },
      { id: 2, author: "Marcus L.", rating: 5, date: "April 15, 2026", comment: "Been looking for something that doesn't feel like a grease pit. This is it. The lavender really helps the skin." }
    ]
  },
  {
    id: 2,
    slug: "the-set-piece-oil",
    name: "The Set Piece",
    type: "Beard Oil",
    notes: "Cedarwood, Bergamot & Black Pepper",
    desc: "Grounded, earthy, and sophisticated for the club dinner.",
    price: 18,
    image: "/api/media/assets/the-set-piece.png",
    details: "A sophisticated, woody profile designed for formal clubhouse occasions. The Set Piece combines the earthy strength of Cedarwood with the complex citrus of Bergamot and a subtle kick of Black Pepper.",
    ingredients: "Jojoba Oil, Grapeseed Oil, Argan Oil, Vitamin E, Cedarwood Essential Oil, Bergamot Essential Oil, Black Pepper Essential Oil.",
    usage: "Massage into the beard and skin underneath. Best used before a social event for a lasting, sophisticated scent profile.",
    reviews: [
      { id: 3, author: "Alun W.", rating: 5, date: "April 25, 2026", comment: "The black pepper gives it a nice edge. Feels premium. Great for the post-match dinner." }
    ]
  },
  {
    id: 3,
    slug: "the-gainline-oil",
    name: "The Gainline",
    type: "Beard Oil",
    notes: "Peppermint, Eucalyptus & Rosemary",
    desc: "Sharp, cooling, and designed to wake you up before a cold fixture.",
    price: 18,
    image: "/api/media/assets/The-gainline.png",
    details: "Built for the early kick-off on a frost-covered pitch. The Gainline uses high concentrations of Peppermint and Eucalyptus to provide a cooling sensation that opens the senses and wakes up the skin.",
    ingredients: "Jojoba Oil, Grapeseed Oil, Castor Oil, Vitamin E, Peppermint Essential Oil, Eucalyptus Essential Oil, Rosemary Essential Oil.",
    usage: "Apply to a clean beard. The eucalyptus and peppermint are particularly effective at clearing the senses during cold weather match days.",
    reviews: [
      { id: 4, author: "Owen F.", rating: 4, date: "April 10, 2026", comment: "Very cooling. Definitely wakes you up. A bit strong if you apply too much, but effective." }
    ]
  }
];

export const beardButters = [
  {
    id: 4,
    slug: "the-third-half-butter",
    name: "The Third Half",
    type: "Beard Butter",
    notes: "Lemon, Sweet Orange & Lavender",
    desc: "Deep conditioning with a light hold. The perfect post-match recovery blend.",
    price: 22,
    image: "/api/media/assets/thirdhalfbutt.png",
    details: "Combining the refreshing scent of The Third Half with the deep conditioning power of Shea and Mango butter. Perfect for long-term beard health and light styling.",
    ingredients: "Shea Butter, Mango Butter, Beeswax, Jojoba Oil, Lemon Essential Oil, Sweet Orange Essential Oil, Lavender Essential Oil.",
    usage: "Scoop a small amount, melt between palms, and apply thoroughly through the beard. Best applied at night for deep conditioning.",
    reviews: [
      { id: 5, author: "James T.", rating: 5, date: "May 1, 2026", comment: "Softens the beard like nothing else. The butter is smooth and absorbs well." }
    ]
  },
  {
    id: 5,
    slug: "the-set-piece-butter",
    name: "The Set Piece",
    type: "Beard Butter",
    notes: "Cedarwood, Bergamot & Black Pepper",
    desc: "Smooth, earthy conditioning for the club dinner.",
    price: 22,
    image: "/api/media/assets/setpiecebutt.png",
    details: "A heavy-duty conditioner with our signature sophisticated scent. Tames flyaways and provides a healthy, matte sheen suitable for the formal clubhouse setting.",
    ingredients: "Shea Butter, Cocoa Butter, Beeswax, Argan Oil, Cedarwood Essential Oil, Bergamot Essential Oil, Black Pepper Essential Oil.",
    usage: "Work a pea-sized amount into the beard to tame stray hairs and lock in moisture. Provides a soft, manageable hold.",
    reviews: [
      { id: 6, author: "Liam K.", rating: 5, date: "April 29, 2026", comment: "Holds those stray hairs in place without feeling stiff. Scent is incredible." }
    ]
  },
  {
    id: 6,
    slug: "the-gainline-butter",
    name: "The Gainline",
    type: "Beard Butter",
    notes: "Peppermint, Eucalyptus & Rosemary",
    desc: "Cooling moisture to lock in hydration before a warm fixture.",
    price: 22,
    image: "/api/media/assets/gainlinebutt.png",
    isSoldOut: true,
    details: "Designed to lock in moisture and protect the beard during physical exertion. The cooling essential oils provide a refreshing sensation that lasts through the warm-up.",
    ingredients: "Shea Butter, Mango Butter, Beeswax, Castor Oil, Peppermint Essential Oil, Eucalyptus Essential Oil, Rosemary Essential Oil.",
    usage: "Apply before heading out to the pitch to provide a protective layer against the elements and friction.",
    reviews: [
      { id: 7, author: "Finn R.", rating: 4, date: "April 22, 2026", comment: "Great protection for the winter matches. Smells very fresh." }
    ]
  }
];

export const bundles = [
  {
    id: 7,
    slug: "the-full-front-row",
    name: "The Full Front Row",
    type: "Gift Set",
    notes: "Complete Oil Collection",
    desc: "All three of our signature oils for the ultimate post-match recovery.",
    price: 48,
    image: "/api/media/assets/room.png", // using an existing image as placeholder
    details: "The ultimate kit for the dedicated rugby player. Includes The Third Half, The Set Piece, and The Gainline beard oils. This set provides a scent profile for every occasion, from the cold morning kick-off to the formal club dinner.",
    ingredients: "See individual product pages for complete ingredient lists.",
    usage: "Select the appropriate oil for your pre or post-match needs.",
    reviews: []
  },
  {
    id: 8,
    slug: "the-matchday-kit",
    name: "The Matchday Kit",
    type: "Gift Set",
    notes: "Oil & Butter Duo",
    desc: "The perfect pairing. Choose your scent profile in both oil and butter.",
    price: 35,
    image: "/api/media/assets/the-set-piece.png", // using an existing image as placeholder
    details: "Lock in moisture and protect your beard with this essential duo. The Matchday Kit includes our signature Beard Oil for deep conditioning and our Beard Butter for a light, protective hold.",
    ingredients: "See individual product pages for complete ingredient lists.",
    usage: "Apply the oil first for deep conditioning, followed by the butter for hold and protection.",
    reviews: []
  }
];

export const allProducts = [...beardOils, ...beardButters, ...bundles];
