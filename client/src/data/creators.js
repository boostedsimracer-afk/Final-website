const baseAsset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const FALLBACK_CAR_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%2314161a'/%3E%3Cstop offset='100%25' stop-color='%231b1e24'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='500' fill='url(%23g)'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='sans-serif' font-size='26' font-weight='700' letter-spacing='4'%3EVELOCEHUB%3C/text%3E%3C/svg%3E";

export const FALLBACK_AVATAR =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' rx='60' fill='%231b1e24'/%3E%3Ccircle cx='60' cy='46' r='20' fill='%239ca3af'/%3E%3Cpath d='M26 102c6-20 20-30 34-30s28 10 34 30' fill='%239ca3af'/%3E%3C/svg%3E";

export const creatorsData = [
  {
    id: 'hamza-jpg',
    name: 'Hamza Ali',
    handle: '@Hmza.jpg',
    city: 'Khobar',
    specialty: 'Rollings & Interior Textures',
    gear: 'Sony A7IV • 24-70mm f/2.8 GM • CPL Filter',
    startingRate: 450,
    rating: 4.9,
    reviewsCount: 24,
    avatar: baseAsset('images/creators/creator-01/avatar.webp'),
    coverImage: baseAsset('images/creators/creator-01/cover.webp'),
    coverAlt: 'Silver Porsche 911 GT3 captured in a coastal golden-hour rolling shot',
    bio: 'Automotive visual artist based in Khobar, Eastern Province. Specializing in high-speed rolling shots, wheel fitment framing, and deep interior details.',
    gallery: [
      {
        src: baseAsset('images/creators/creator-01/portfolio-01.webp'),
        alt: 'BMW M3 in motion during a highway rolling shot',
        caption: 'BMW M3 — Highway Rolling',
      },
      {
        src: baseAsset('images/creators/creator-01/portfolio-02.webp'),
        alt: 'Bentley Continental GT stitched leather cabin and dashboard detail',
        caption: 'Bentley Continental GT — Interior Textures',
      },
      {
        src: baseAsset('images/creators/creator-01/portfolio-03.webp'),
        alt: 'Audi RS6 forged wheel and carbon ceramic brake caliper close-up',
        caption: 'Audi RS6 — Wheel & Brake Fitment',
      },
      {
        src: baseAsset('images/creators/creator-01/portfolio-04.webp'),
        alt: 'Mercedes C63 rear three-quarter highway rolling shot',
        caption: 'Mercedes C63 — Rear Rolling Frame',
      },
      {
        src: baseAsset('images/creators/creator-01/portfolio-05.webp'),
        alt: 'Porsche Taycan cockpit and digital trim interior detail',
        caption: 'Porsche Taycan — Cockpit Detail',
      },
      {
        src: baseAsset('images/creators/creator-01/portfolio-06.webp'),
        alt: 'Nissan GT-R framed during a high-speed rolling session',
        caption: 'Nissan GT-R — Motion Study',
      },
    ],
    packages: [
      { name: 'Street Stance Set', price: 450, features: ['10 Retouched Photos', 'Golden Hour Lighting', '2 Locations'] },
      { name: 'Highway Rollings Pro', price: 750, features: ['15 Retouched Photos', '3 High-Speed Rolling Runs', '4K Reel Included'] },
      { name: 'Commercial Dealership', price: 1400, features: ['Full Interior/Exterior Scan', '30 Edited High-Res Photos', 'Next-Day Delivery'] },
    ],
  },
  {
    id: 'faisal-r',
    name: 'Faisal Al-Otaibi',
    handle: '@faisal_apex',
    city: 'Riyadh',
    specialty: 'Track & Supercars',
    gear: 'Canon R5 • 70-200mm f/2.8 • Drone Air 3',
    startingRate: 650,
    rating: 5.0,
    reviewsCount: 38,
    avatar: baseAsset('images/creators/creator-02/avatar.webp'),
    coverImage: baseAsset('images/creators/creator-02/cover.webp'),
    coverAlt: 'Red Ferrari 488 Pista photographed on circuit asphalt with mountain backdrop',
    bio: 'Riyadh-based creator covering private collections, dealership inventory showcases, and Diriyah track days.',
    gallery: [
      {
        src: baseAsset('images/creators/creator-02/portfolio-01.webp'),
        alt: 'Lamborghini Revuelto displayed inside a dramatic architectural showroom',
        caption: 'Lamborghini Revuelto — Showroom Showcase',
      },
      {
        src: baseAsset('images/creators/creator-02/portfolio-02.webp'),
        alt: 'Aerial overhead view of a McLaren 765LT on open asphalt',
        caption: 'McLaren 765LT — Aerial Perspective',
      },
      {
        src: baseAsset('images/creators/creator-02/portfolio-03.webp'),
        alt: 'Ferrari SF90 framed against modern Riyadh architectural geometry',
        caption: 'Ferrari SF90 — Architectural Study',
      },
      {
        src: baseAsset('images/creators/creator-02/portfolio-04.webp'),
        alt: 'Aston Martin DBS photographed in a clean luxury dealership setting',
        caption: 'Aston Martin DBS — Dealership Inventory',
      },
      {
        src: baseAsset('images/creators/creator-02/portfolio-05.webp'),
        alt: 'Porsche 911 GT3 RS cornering at speed during a track session',
        caption: 'Porsche GT3 RS — Track Action',
      },
      {
        src: baseAsset('images/creators/creator-02/portfolio-06.webp'),
        alt: 'Private hypercar collection featuring Bugatti, Pagani, and Koenigsegg',
        caption: 'Private Hypercar Collection',
      },
    ],
    packages: [
      { name: 'Private Collection Set', price: 650, features: ['12 High-Res Photos', 'Studio Lighting Rig', 'Detail Closeups'] },
      { name: 'Track Day Cinema', price: 1200, features: ['FPV Drone Chases', 'Full Event Coverage', 'Color Graded Reel'] },
    ],
  },
  {
    id: 'tariq-j',
    name: 'Tariq Mansoor',
    handle: '@tm_cinema',
    city: 'Jeddah',
    specialty: 'Cinematic 4K Reels',
    gear: 'Sony FX3 • Gimbal & Rig • 35mm f/1.4 GM',
    startingRate: 800,
    rating: 4.8,
    reviewsCount: 19,
    avatar: baseAsset('images/creators/creator-03/avatar.webp'),
    coverImage: baseAsset('images/creators/creator-03/cover.webp'),
    coverAlt: 'Matte Mercedes-AMG GT captured along the Red Sea coast at sunset',
    bio: 'Corniche rolling shots and short-form cinematic video reels tailored for automotive social campaigns and builds.',
    gallery: [
      {
        src: baseAsset('images/creators/creator-03/portfolio-01.webp'),
        alt: 'Lexus LC500 parked along a calm waterfront promenade',
        caption: 'Lexus LC500 — Waterfront Frame',
      },
      {
        src: baseAsset('images/creators/creator-03/portfolio-02.webp'),
        alt: 'Ford Mustang lit by overhead tunnel lights in motion',
        caption: 'Ford Mustang — Tunnel Sequence',
      },
      {
        src: baseAsset('images/creators/creator-03/portfolio-03.webp'),
        alt: 'Toyota Supra captured in a coastal rolling shot at dusk',
        caption: 'Toyota Supra — Coastal Rolling',
      },
      {
        src: baseAsset('images/creators/creator-03/portfolio-04.webp'),
        alt: 'Nissan Z framed during blue hour by the sea',
        caption: 'Nissan Z — Blue Hour Portrait',
      },
      {
        src: baseAsset('images/creators/creator-03/portfolio-05.webp'),
        alt: 'Dodge Challenger cruising an open desert highway',
        caption: 'Dodge Challenger — Desert Highway',
      },
      {
        src: baseAsset('images/creators/creator-03/portfolio-06.webp'),
        alt: 'Audi R8 positioned inside a moody underground concrete garage',
        caption: 'Audi R8 — Underground Cinema',
      },
    ],
    packages: [
      { name: 'Instagram 4K Reel', price: 800, features: ['60-Second Graded Reel', 'Licensed Sound Design', 'Corniche Backdrop'] },
      { name: 'Full Video Campaign', price: 1800, features: ['2 Extended Cut Videos', 'Behind The Scenes', 'Raw Footage Access'] },
    ],
  },
  {
    id: 'yousef-k',
    name: 'Yousef Al-Dossary',
    handle: '@dossary_visuals',
    city: 'Khobar',
    specialty: 'Stance & Golden Hour',
    gear: 'Nikon Z8 • 50mm f/1.2 • Circular Polarizer',
    startingRate: 400,
    rating: 4.9,
    reviewsCount: 15,
    avatar: baseAsset('images/creators/creator-04/avatar.webp'),
    coverImage: baseAsset('images/creators/creator-04/cover.webp'),
    coverAlt: 'Modified Nissan Silvia S15 photographed at golden hour',
    bio: 'Capturing modified cars, fitment details, and sunset portraits around the Eastern Province.',
    gallery: [
      {
        src: baseAsset('images/creators/creator-04/portfolio-01.webp'),
        alt: 'Cleanly modified Honda Civic EK hatchback parked in warm light',
        caption: 'Honda Civic EK — Golden Hour Stance',
      },
      {
        src: baseAsset('images/creators/creator-04/portfolio-02.webp'),
        alt: 'Widebody Mazda RX-7 framed in low evening light',
        caption: 'Mazda RX-7 — Widebody Profile',
      },
      {
        src: baseAsset('images/creators/creator-04/portfolio-03.webp'),
        alt: 'Toyota Chaser sedan photographed in classic JDM street style',
        caption: 'Toyota Chaser — Street Build',
      },
      {
        src: baseAsset('images/creators/creator-04/portfolio-04.webp'),
        alt: 'Close-up of BMW E36 wheel lip and fender fitment',
        caption: 'BMW E36 — Fitment Study',
      },
      {
        src: baseAsset('images/creators/creator-04/portfolio-05.webp'),
        alt: 'Detailed Toyota Supra 2JZ engine bay under warm light',
        caption: 'Toyota Supra — Engine Bay Detail',
      },
      {
        src: baseAsset('images/creators/creator-04/portfolio-06.webp'),
        alt: 'Subaru WRX STI posed against a warm Eastern Province sunset',
        caption: 'Subaru WRX STI — Sunset Session',
      },
    ],
    packages: [
      { name: 'Fitment Spotlight', price: 400, features: ['8 Focused Detail Photos', 'Wheels & Bay Shots', 'High Resolution'] },
      { name: 'Golden Hour Session', price: 600, features: ['15 Sunset Photos', '2 Car Maximum', 'Custom Color Preset'] },
    ],
  },
  {
    id: 'sayed-bh',
    name: 'Sayed Al-Alawi',
    handle: '@bh_trackshots',
    city: 'Manama',
    specialty: 'BIC Circuit & Track Days',
    gear: 'Sony A1 • 70-200mm f/2.8 GM II • 24mm f/1.4',
    startingRate: 500,
    rating: 5.0,
    reviewsCount: 31,
    avatar: baseAsset('images/creators/creator-05/avatar.webp'),
    coverImage: baseAsset('images/creators/creator-05/cover.webp'),
    coverAlt: 'Ferrari 296 GT3 race car cornering under stadium floodlights at night',
    bio: 'Automotive and motorsport photographer based in Manama, Bahrain. Regular shooter at Bahrain International Circuit (BIC) covering drag nights, drift events, and supercar track meets.',
    gallery: [
      {
        src: baseAsset('images/creators/creator-05/portfolio-01.webp'),
        alt: 'Porsche GT3 Cup race car attacking a circuit apex',
        caption: 'Porsche GT3 Cup — Circuit Apex',
      },
      {
        src: baseAsset('images/creators/creator-05/portfolio-02.webp'),
        alt: 'Nissan Silvia mid-drift surrounded by tire smoke under lights',
        caption: 'Nissan Silvia — Drift Competition',
      },
      {
        src: baseAsset('images/creators/creator-05/portfolio-03.webp'),
        alt: 'Audi R8 LMS GT3 surrounded by pit crew during endurance service',
        caption: 'Audi R8 LMS — Pit Lane Action',
      },
      {
        src: baseAsset('images/creators/creator-05/portfolio-04.webp'),
        alt: 'BMW M4 GT3 captured with a crisp low-shutter panning shot',
        caption: 'BMW M4 GT3 — High-Speed Pan',
      },
      {
        src: baseAsset('images/creators/creator-05/portfolio-05.webp'),
        alt: 'Chevrolet Camaro launching down a floodlit drag strip',
        caption: 'Chevrolet Camaro — Drag Night Launch',
      },
      {
        src: baseAsset('images/creators/creator-05/portfolio-06.webp'),
        alt: 'Honda NSX photographed against Manama city lights at night',
        caption: 'Honda NSX — Manama Night Showcase',
      },
    ],
    packages: [
      { name: 'BIC Track Session', price: 550, features: ['20 High-Speed Action Shots', 'Pit Lane & Trackside Access', 'Full Edit & Color Grade'] },
      { name: 'Supercar Showcase Set', price: 850, features: ['15 Retouched Deliverables', 'Seef / Manama Night Backdrop', 'Rolling Shots Included'] },
    ],
  },
  {
    id: 'omar-z',
    name: 'Omar Al-Zahrani',
    handle: '@omar_nocturne',
    city: 'Riyadh',
    specialty: 'Night Rollers & Editorial',
    gear: 'Leica SL2-S • 35mm APO • Light Painting Tube',
    startingRate: 700,
    rating: 4.9,
    reviewsCount: 27,
    avatar: baseAsset('images/creators/creator-06/avatar.webp'),
    coverImage: baseAsset('images/creators/creator-06/cover.webp'),
    coverAlt: 'Black BMW M4 coupe framed beneath illuminated glass towers at night',
    bio: 'Nightlife and architectural car photographer in Riyadh. Known for moody KAFD neon reflections, light-painted bodywork, and magazine-grade color grading.',
    gallery: [
      {
        src: baseAsset('images/creators/creator-06/portfolio-01.webp'),
        alt: 'Mercedes SLS AMG sculpted with long-exposure light painting',
        caption: 'Mercedes SLS AMG — Light Painting',
      },
      {
        src: baseAsset('images/creators/creator-06/portfolio-02.webp'),
        alt: 'Porsche 918 Spyder positioned in a moody illuminated tunnel',
        caption: 'Porsche 918 Spyder — Tunnel Study',
      },
      {
        src: baseAsset('images/creators/creator-06/portfolio-03.webp'),
        alt: 'Lexus LFA reflecting geometric modern glass facades at night',
        caption: 'Lexus LFA — Architectural Reflections',
      },
      {
        src: baseAsset('images/creators/creator-06/portfolio-04.webp'),
        alt: 'Audi RS7 cruising at night with city lights streaking behind',
        caption: 'Audi RS7 — Night Rolling',
      },
      {
        src: baseAsset('images/creators/creator-06/portfolio-05.webp'),
        alt: 'Lamborghini Huracan STO staged inside a raw concrete garage',
        caption: 'Lamborghini Huracan STO — Concrete Studio',
      },
      {
        src: baseAsset('images/creators/creator-06/portfolio-06.webp'),
        alt: 'Aston Martin Vantage captured with soft light-painted highlights',
        caption: 'Aston Martin Vantage — Nocturne Paint',
      },
    ],
    packages: [
      { name: 'KAFD Night Editorial', price: 700, features: ['12 Light-Painted Shots', 'City Skyline Backdrop', '48h Turnaround'] },
      { name: 'Collector Monograph', price: 1500, features: ['25 Fine-Art Prints Ready', 'Studio + Night Session', 'Custom Color LUT'] },
    ],
  },
];
