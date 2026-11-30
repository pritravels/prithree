import {
  Destination,
  ExperienceItem,
  GuideArticle,
  TourPackage,
} from '../types/travel';

export const BRAND_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvIUL6nLmTf82IWwQ6Bx9dGPkBcVDQMLPdqCuPPIyerj9XUiFjcQP75_P5KOMCiZ3-QgaZOxjoIzGKlUWPUgD0DciPQ_u78sIRhjdO5avxIaIOqKGJTtI6rUt9-MGw3342vm9KLFW6pWTgJfI0GwVCO7BKbyyx91nE2aXGZ3OxSOX8hveHS75TwHDSp8oItmSiRzHxPHA1Dfxu6xgd7RS16ZfSKi57Jo184-huqyY',
  profile:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAHVjSRx5kDn16q39gynrFajkibuk-QcfQ4reiblYEUTf_g28bisLi6deWyTYks_yyuFsOTlBkRBGFbvFu4OmUQalE6v1qJSorfmJXg1-JuMjKfb8IO-JVCqCHsxyVoYGD3_vIz59a9pFmrrVQvyVWQMRBnNILbms0eoUTXqZxy0QRxOFzej39m9opsNIf4GqwFzplYyv3K0XVlxu1gZg9elup7iG_F1cFbG54xNzs',
  heroElla:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuASeOAPOjjzImx8clhwldJQ6C9fTulkH6VJz6BV2jc7vAydPoEOLS_J4UNSPOXGHaFspL9-UCGoPZa1G9XlGrThq_fPLzXU-n2shaBIK67y8yr5dXPoAfAExVTARMz80ETpjJS8aeHxYVtvrZxZIhPHRP-P6WNovFSyULNf1SKWmkF6zip9DeTZRsN76KC4NJqJTomjnd282V55GLR6YOLev2Z72on8LKksnPTTTQA',
};

export const DESTINATIONS: Destination[] = [
  {
    id: 'ella',
    name: 'Ella & The Nine Arch Bridge',
    kicker: 'Highlands',
    elevationOrTag: '1,041m Elevation',
    shortDescription:
      'Misty mountain trails, emerald tea plantations, hidden cold-water waterfalls, and the iconic colonial viaduct.',
    fullDescription:
      'Perched high in the Uva mountain basin, Ella slows time down to the rhythm of drifting mist and distant train whistles. Walk along mossy stone viaducts at dawn, climb Little Adam’s Peak above clouds of emerald tea, and unwind in hillside bungalows overlooking Ella Gap.',
    bestTime: 'January – May (Crisp, clear mountain mornings)',
    signatureStays: ['Nine Skies Ella', '98 Acres Resort & Spa', 'Zion View Sanctuary'],
    highlights: [
      'Sunrise traverse over the Nine Arch Bridge before crowds arrive',
      'Private guided ridge walk across Ella Rock & Little Adam’s Peak',
      'First-class observation rail descent from Nanu Oya through mist valleys',
      'Artisanal single-estate Uva tea tasting at Halpewatte',
    ],
    regionKey: 'highlands',
    image: BRAND_IMAGES.heroElla,
    imageAlt: 'Ella Highlands and Nine Arch Bridge surrounded by emerald tea estates',
    featured: true,
  },
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    kicker: 'UNESCO Heritage',
    shortDescription:
      'Ancient 5th-century citadel and sky palace rising above the emerald canopy.',
    fullDescription:
      'King Kashyapa’s 200-meter monolithic fortress commands the dry-zone plains of the Cultural Triangle. Ascend past mirror walls, celestial frescoes, and colossal carved lion paws before descending to tranquil lotus-filled water gardens.',
    bestTime: 'December – April & July – September',
    signatureStays: ['Water Garden Sigiriya', 'Aliya Resort & Spa', 'Ulagalla Sanctuary'],
    highlights: [
      'Early-morning private archaeologist climb of Lion Rock',
      'Sunset panorama from neighboring Pidurangala boulder ridge',
      'Private canoe paddle across Habarana’s quiet reservoir',
    ],
    regionKey: 'triangle',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBKq91PGRqdy3uIPN6pWFuJbenUPUrCMiW19fezZaOvhV2NDcu6NV3nHxWFtkePuGJk3rwDH1HhCmH6CI_H7HAAsi9nk2p0A7FbBDPdqTjbqa-SU3mYIIehbdr7NxAfn2YMmRYXdq1mnJ6N0LrwFh2bJFOZQdJrwJM8jd8IGYcspLpktyEheXg-yLt6IcREfVbtU1BNyV3hDQJFSMnVhugDgctwrVF6TeMz5zxtilk',
    imageAlt: 'Sigiriya Lion Rock rising from lush green jungle canopy at sunrise',
  },
  {
    id: 'galle-fort',
    name: 'Galle Fort',
    kicker: 'Southern Bastion',
    shortDescription:
      '17th-century ramparts, artisan jewelry ateliers, and restored spice merchant villas.',
    fullDescription:
      'A living UNESCO sanctuary enclosed by coral-stone sea bastions. Behind Dutch colonial archways sit courtyards scented with frangipani, heritage libraries, hand-loomed textile studios, and intimate rooftop dining overlooking the Indian Ocean.',
    bestTime: 'November – April (Golden dry coastal season)',
    signatureStays: ['Amangalla', 'Galle Fort Hotel', 'The Fort Printers'],
    highlights: [
      'Private architectural walk with a conservation historian along the ramparts',
      'Sunset cocktails near Flag Rock and the historic Galle Lighthouse',
      'Curated visits to Ceylon sapphire ateliers and spice courtyards',
    ],
    regionKey: 'coast',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBzydUFxF-pqE97EoiEIpU34D32h2CM1avatVRDLka-6WsFf4HF7NPkjK3eY9rQGFqC2Wv5qJBNAqLitUERKStLKWvhyHBeWuH3nOUypn0D4yHpP8kJk7RTE8myXpk4dM1MOxdAUZDxPP6_KMwW6v5Uj56lNojohuxB7BkMFjkI3xfkh8mvT66hqN4_t-aYBMHgIlge4CxnMCwtKTtSTYHemL_KWo9r9HDg9zZiZwc',
    imageAlt: 'Historic cobblestone streets and Dutch colonial ramparts of Galle Fort',
  },
  {
    id: 'kandy',
    name: 'Kandy',
    kicker: 'Sacred Kingdom',
    shortDescription: 'Royal botanical gardens and the revered Temple of the Tooth.',
    fullDescription:
      'Sri Lanka’s last royal highland capital cradles an emerald lake ringed by misty hills. Witness centuries-old drumming rituals during evening Thevava ceremonies and wander Peradeniya’s towering avenues of royal palms and rare orchids.',
    bestTime: 'December – April & July – August (Esala Season)',
    signatureStays: ['Kings Pavilion Kandy', 'The Kandy House', 'W15 Hanthana'],
    highlights: [
      'Private guided evening puja at Sri Dalada Maligawa (Temple of the Tooth)',
      'Morning walk through Royal Botanical Gardens of Peradeniya',
      'Visit to traditional Kandyan brassware & woodcarving workshops',
    ],
    regionKey: 'triangle',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCTdH1h3d9gZJbTpnid2vPSE_9TSntBQXWcaobuKJxTRmQ_5Vt03nNm0oVwhRel_JulTyGYjwAx07h_04VLUwcMK8mX90F9rgX9f3kPTHuyc0m7oHA5eIY7CRoR2Qqs4n6x8zZaJ5HV5f1vh1p0tW8ThBux_gcjfidOYfazIT8RMzI-UIbs-vXFQIKNowPFJMRg5ydteB4pxMhxnMntzZbBpTvGRx9mgK6sYwKFAKo',
    imageAlt: 'Temple of the Sacred Tooth Relic reflected in Kandy lake at dusk',
  },
  {
    id: 'yala',
    name: 'Yala National Park',
    kicker: 'Wild Frontier',
    shortDescription:
      'Dense coastal scrub harboring the world’s highest leopard density.',
    fullDescription:
      'Where weathered granite outcrops meet coastal lagoons and palu forest. Dawn and dusk private 4x4 safaris with master naturalists reveal Sri Lankan leopards, sloth bears, mugger crocodiles, and herds of wild elephants.',
    bestTime: 'February – July (Peak leopard visibility)',
    signatureStays: ['Wild Coast Tented Lodge', 'Chena Huts by Uga', 'Leopard Trails'],
    highlights: [
      'Private full-day or twin dawn/dusk game drives in custom 4x4 defenders',
      'Tracked by veteran conservation naturalists away from main convoys',
      'Sundowner setups beside secluded coastal dunes',
    ],
    regionKey: 'wildlife',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDs3TZPrpyg1mPuhPsFiC9yX387uZeGGKAo1dNdocXuvxpLM6fhd2h3CmDmcI_1yD0-r7VS3QoxFQpQJVHOhFegLLffx4eg1ioNI_CqiyMxC3C4iYWMBwQcFr1ftnsoT6SVpx_w01DCaTtnBE6JLvJfYGp6wXOpCQOoRL_pyQw_Bs6fEFxBh26bY7kVzZgfNREhRMX6NU5mlFCTN3Hu0HZ5G-Q43JQOOoj4q3aG25o',
    imageAlt: 'Sri Lankan leopard resting on a granite boulder in Yala National Park',
  },
  {
    id: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    kicker: 'Little England',
    shortDescription:
      'Cascading waterfalls, crisp mountain air, and premier single-origin tea estates.',
    fullDescription:
      'At 1,868 meters above sea level, rolling tea carpets meet eucalyptus groves, colonial country clubs, and misty Horton Plains escarpments. Stay in restored planter bungalows with roaring log fires and high tea on manicured lawns.',
    bestTime: 'January – April & August – September',
    signatureStays: ['Ceylon Tea Trails', 'Goatfell', 'The Grand Hotel Heritage Wing'],
    highlights: [
      'Horton Plains & World’s End dawn escarpment trek',
      'Planter-led tea manufacturing & tasting tour in Dimbula or Hatton',
      'Private afternoon high tea overlooking Lake Gregory',
    ],
    regionKey: 'highlands',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBhRkR38SDXuZjPz1dB1l3S03yOi6dclSv1bK6z60lfm92CeJLXVV_POh8jdnRxM8bQkaDEm6P_ijrdjf349Yr9KSPxufzJM0HZ0uO-UI_uYAwmoSeh2qMe870Rtc1K6e8ysDd-Uwf3BB-NXuY2YbjlIC6gdK6GVNF3LwKvhDhQXvHHG0b9tET-ti0HzoB7v7SDmXJc4bdMiVabGMUv-eWd-85e4mpiJsWeQQqtz3E',
    imageAlt: 'Lush rolling tea estates and colonial hill country manor in Nuwara Eliya',
  },
  {
    id: 'mirissa',
    name: 'Mirissa',
    kicker: 'Coastal Haven',
    shortDescription:
      'Blue whale maritime expeditions, sunset palm hills, and secluded golden sands.',
    fullDescription:
      'A crescent of golden sand framed by leaning coconut palms and deep continental shelf waters where blue whales and spinner dolphins migrate. Combine morning marine charters with barefoot beachfront dining and cliffside spas.',
    bestTime: 'November – April (Calm seas & whale migration peak)',
    signatureStays: ['Cape Weligama', 'Lantern Boutique Hotel', 'Sri Sharavi Beach Villas'],
    highlights: [
      'Private ethical marine biologist charter for blue whale watching',
      'Sunset climbs up Coconut Tree Hill & hidden cove swims in Talalla',
      'Fresh-caught lagoon crab and reef fish barbecue by lantern light',
    ],
    regionKey: 'coast',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCHPCbIU5AFYBIklY1Pd0hk5ikaMaBp2dizm_uxYSwZwzfSEM4Vyb0dnm170yPzp8v1E1SVa0TKDvQxDKTOQWTq9s3aiTFVLFlNunHgrlTNXiL1_dOIlxWYn_t79aWF90Kbbp9jdXOnFrU1dTJj-gDYUtrs-gO34mi5e06l3r2eWeW9cV0H8GWAMgaGfiYCl8MypmBYDhu3JBXRmYvMeB3cA3l4JO2SJ8e95dLnHg8',
    imageAlt: 'Tropical turquoise bay with coconut palms over golden beach in Mirissa',
  },
];

export const TOURS: TourPackage[] = [
  {
    id: 'sri-lanka-highlights',
    title: 'Sri Lanka Highlights',
    badge: 'Most Popular',
    badgeVariant: 'secondary',
    duration: '7 Days / 6 Nights',
    days: 7,
    rating: 4.98,
    reviewsCount: 142,
    routeSummary: 'Colombo • Sigiriya Rock • Kandy • Scenic Train • Ella • Galle Fort',
    highlights: [
      '5-Star & Boutique Heritage Stays',
      'Chauffeur & 1st Class Scenic Train',
    ],
    priceUsd: 1250,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCIww-I3JkDh3pVEM7T4Zf0WiXD3vyOsDJzzEKv2uOS1HI7yLW-JXiNn3nJ3pW30AynxZIC53deJtl1hmBEOoVlcVaChPOQL3LP8aTXKeksGvG-qSz1FRWZi9LU5N1cqHPWOoh7z7mC7oGhNIfn59JDMMpYKhzi2S3vQ4NnKjZV2r9WAMFcD6G7isw0Ju82UNxvpmmcAnLEXcOj_ElSTxnP4QYnZYSnF0RHppVDKxg',
    imageAlt: 'Scenic hill country tea plantation landscape in Sri Lanka',
    category: 'Scenic Highlands',
    region: 'highlands',
    experienceFocus: 'bespoke',
    overview:
      'Our signature one-week circuit weaves together ancient royal citadels, emerald tea highlands via first-class rail, and the storied ramparts of Galle Fort—all anchored by your private SLTDA-certified chauffeur-guide.',
    inclusions: [
      'Private luxury SUV or VIP van with English-fluent chauffeur-guide',
      '6 nights in hand-picked 5-star & boutique heritage properties with breakfast',
      'Reserved 1st-class panoramic seats on the Kandy–Ella mountain train',
      'All monument entry passes including Sigiriya & Temple of the Tooth',
      'VIP fast-track airport greeting & 24/7 WhatsApp concierge support',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Cultural Triangle',
        location: 'Colombo → Sigiriya',
        description:
          'VIP arrival greeting at Bandaranaike International Airport. Refresh with chilled king coconut before cruising north into lush coconut groves and lakefront Sigiriya.',
        stay: 'Water Garden Sigiriya',
      },
      {
        day: 2,
        title: 'Lion Rock Ascent & Village Immersion',
        location: 'Sigiriya',
        description:
          'Beat the morning heat with an early ascent of the 5th-century Sigiriya fortress, followed by a private bullock-cart & lake canoe excursion and woodfire village lunch.',
        stay: 'Water Garden Sigiriya',
      },
      {
        day: 3,
        title: 'Cave Monasteries & Royal Kandy',
        location: 'Dambulla → Kandy',
        description:
          'Explore the gilded fresco caves of Dambulla and an organic Matale spice garden before arriving in Kandy for the evening sacred Tooth Relic drumming ceremony.',
        stay: 'The Kandy House',
      },
      {
        day: 4,
        title: 'Botanical Gardens & Tea Country',
        location: 'Kandy → Nuwara Eliya',
        description:
          'Morning stroll among royal palms in Peradeniya, then wind past cascading waterfalls into misty single-estate tea country for a vintage factory tasting.',
        stay: 'Goatfell Hill Country Bungalow',
      },
      {
        day: 5,
        title: 'The Iconic Mountain Train to Ella',
        location: 'Nanu Oya → Ella',
        description:
          'Board the reserved 1st-class panoramic rail carriage through cloud forests and viaducts into Ella. Afternoon walk along the Nine Arch Bridge.',
        stay: 'Nine Skies Ella',
      },
      {
        day: 6,
        title: 'Southern Ramparts & Ocean Sunset',
        location: 'Ella → Galle Fort',
        description:
          'Morning hike up Little Adam’s Peak before descending south to the coastal bastion of Galle Fort for a guided sunset walk along the 17th-century walls.',
        stay: 'Amangalla / Galle Fort Hotel',
      },
      {
        day: 7,
        title: 'Colombo Farewell & Departure',
        location: 'Galle → Colombo Airport',
        description:
          'Leisurely fort breakfast and optional Geoffrey Bawa architectural tour in Colombo prior to your private airport transfer.',
        stay: 'Departure Transfer',
      },
    ],
  },
  {
    id: 'island-escape',
    title: 'Island Escape: Mountain to Coast',
    badge: 'Best for Couples',
    badgeVariant: 'tertiary',
    duration: '10 Days / 9 Nights',
    days: 10,
    rating: 5.0,
    reviewsCount: 98,
    routeSummary: 'Cultural Triangle • Tea Valleys • Yala Safari • Mirissa & Bentota',
    highlights: [
      'Private Oceanfront Villa Resets',
      'Private Sunset Catamaran Cruise',
    ],
    priceUsd: 1890,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD7VXs6eJyDDKulC033PTgunZlWHy6L-iHXWCD0BTDL1Kjr3Rr1pP7UjWfFRpTaHA5CWl_J9omvo9rHLVSDQDgvjb6Qeq-xJRhvrwqKlCTc2o_FDTt2FZ-ySE5JbSZAgqd7CZY7jTlnX5ygl40W6810mrC3dxLTKgH1qPhhaDtSct5kaKubitPGP1HId5KV76AMhxz3tW6_R8jSH_t8E95aTp5GEIF63mrZk7hFTvU',
    imageAlt: 'Secluded private luxury beachfront pool villa in southern Sri Lanka',
    category: 'Scenic Highlands',
    region: 'coast',
    experienceFocus: 'honeymoon',
    overview:
      'Designed for unhurried romance and barefoot luxury, this 10-day arc pairs candlelit heritage bungalows in the hills with private leopard safaris and cliffside ocean villas on the southern coast.',
    inclusions: [
      '9 nights in intimate boutique villas, tea bungalows & oceanfront suites',
      'Private luxury chauffeur-driven SUV throughout',
      'Private sunset catamaran sail along Mirissa & Weligama Bay',
      '2 private Yala game drives with naturalist & champagne bush sundowner',
      'Candlelit planter’s dinner in Hatton & private beachfront dining',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Negombo Lagoon Sanctuary',
        location: 'Colombo → Negombo / Wilpattu Rim',
        description:
          'Ease into island time beside tranquil lagoon waters after your VIP airport welcome.',
        stay: 'Wallawwa Boutique Hotel',
      },
      {
        day: 2,
        title: 'Sigiriya & Sunset Lotus Lake',
        location: 'Cultural Triangle',
        description:
          'Private sunrise climb at Sigiriya followed by Ayurvedic spa rituals and private lakeside dining.',
        stay: 'Ulagalla Resort',
      },
      {
        day: 3,
        title: 'Kandy Sacred Hills',
        location: 'Dambulla → Kandy',
        description:
          'Explore ancient painted caves and settle into a secluded hill-crest manor above Kandy.',
        stay: 'W15 Hanthana',
      },
      {
        day: 4,
        title: 'Tea Bungalow Sanctuary',
        location: 'Kandy → Hatton',
        description:
          'Arrive at a restored colonial planter’s bungalow surrounded by Castlereagh Reservoir.',
        stay: 'Ceylon Tea Trails',
      },
      {
        day: 5,
        title: 'Highland Trails & Private Tea Tasting',
        location: 'Hatton Tea Valleys',
        description:
          'Guided morning walk through misty tea slopes followed by lawn croquet and gourmet planter’s cuisine.',
        stay: 'Ceylon Tea Trails',
      },
      {
        day: 6,
        title: 'Scenic Descent to Wild Yala',
        location: 'Hatton → Ella → Yala',
        description:
          'Scenic mountain drive pausing at Nine Arch Bridge before reaching luxury tented wilderness.',
        stay: 'Wild Coast Tented Lodge',
      },
      {
        day: 7,
        title: 'Dawn Leopard Safari',
        location: 'Yala National Park',
        description:
          'Private dawn & dusk 4x4 safaris tracking leopards, elephants, and coastal birdlife.',
        stay: 'Wild Coast Tented Lodge',
      },
      {
        day: 8,
        title: 'Clifftop Coast & Catamaran Sail',
        location: 'Yala → Weligama / Mirissa',
        description:
          'Check into your private ocean-view pool villa before setting sail on a private sunset catamaran.',
        stay: 'Cape Weligama',
      },
      {
        day: 9,
        title: 'Galle Fort & Bentota Shores',
        location: 'Galle → Bentota',
        description:
          'Morning exploration of Galle’s artisan boutiques and sunset cocktails beside calm Bentota sands.',
        stay: 'KK Beach / Taru Villas Bentota',
      },
      {
        day: 10,
        title: 'Airport Transfer',
        location: 'Bentota → Colombo Airport',
        description: 'Expressway transfer directly to your departing flight.',
        stay: 'Departure Transfer',
      },
    ],
  },
  {
    id: 'wild-sri-lanka-safari',
    title: 'Wild Sri Lanka Safari',
    badge: 'Wildlife Specialist',
    badgeVariant: 'primary',
    duration: '6 Days / 5 Nights',
    days: 6,
    rating: 4.95,
    reviewsCount: 86,
    routeSummary: 'Udawalawe Elephants • Yala Leopards • Bundala Birds • Sinharaja',
    highlights: [
      'Luxury Tented Camps under Stars',
      'Master Naturalist Tracker Included',
    ],
    priceUsd: 1420,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB4T2DxdlWQTmZfJszTxO2wX3MYUomCrpIeMzVVh-5b6C1edhiJWjr0U5JXcr7i0lx3T9Ukf3CrIIoUP0uqU68FjqYaT8zgErMNc7_Bl3Ml8X6vBeOgaz7hXwvg8qLjmTdppd_oDaMxKi9mbUVhKH1uuRfq89nvKcyINXh8npqKX8lbXTGozceyHh_U0jlDnpCppcM2bCQPhJTOhllpMl_jq493v6Ai-4IIEekomEg',
    imageAlt: 'Wild Asian elephants walking across Minneriya lake shores',
    category: 'Wildlife Safari',
    region: 'wildlife',
    experienceFocus: 'safari',
    overview:
      'Built for wildlife enthusiasts and photographers, this expedition strings together Sri Lanka’s premier biosphere reserves—from Sinharaja’s UNESCO cloud rainforest to Yala’s leopard territory.',
    inclusions: [
      'Master wildlife naturalist accompanying all park drives',
      '5 nights in luxury eco-tented camps & rainforest lodges',
      'All private open-top 4x4 safari jeeps & national park conservation permits',
      'Gourmet bush breakfasts and starlit campfires',
      'Private chauffeur vehicle between national parks',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Into the Emerald Rainforest',
        location: 'Colombo → Sinharaja Reserve',
        description:
          'Transfer south-east to the fringe of UNESCO Sinharaja Forest Reserve for a twilight amphibian and bird walk.',
        stay: 'Rainforest Eco Lodge',
      },
      {
        day: 2,
        title: 'Endemic Canopy Trek & Udawalawe',
        location: 'Sinharaja → Udawalawe',
        description:
          'Morning guided rainforest trek spotting mixed-species bird flocks before reaching Udawalawe for an afternoon elephant safari.',
        stay: 'Kalu’s Hideaway / Mahoora Tented Camp',
      },
      {
        day: 3,
        title: 'Elephant Herds & Bush Camp',
        location: 'Udawalawe → Yala',
        description:
          'Sunrise game drive by Udawalawe reservoir, then journey to your luxury tented camp bordering Yala Block 1.',
        stay: 'Leopard Trails Yala',
      },
      {
        day: 4,
        title: 'Full-Day Leopard & Sloth Bear Tracking',
        location: 'Yala National Park',
        description:
          'Full-day bespoke safari deep inside quieter park sectors with shaded riverside picnic lunch.',
        stay: 'Leopard Trails Yala',
      },
      {
        day: 5,
        title: 'Bundala Wetlands & Marine Coast',
        location: 'Bundala → Tangalle',
        description:
          'Morning wetland expedition among greater flamingos and migratory shorebirds, ending on peaceful Tangalle sands.',
        stay: 'Amanwella / Anantara Tangalle',
      },
      {
        day: 6,
        title: 'Coastal Highway to Colombo',
        location: 'Tangalle → Colombo Airport',
        description: 'Smooth expressway transfer to Colombo or onward beach extension.',
        stay: 'Departure Transfer',
      },
    ],
  },
  {
    id: 'cultural-heritage-journey',
    title: 'Cultural Heritage Journey',
    badge: 'Archaeological Deep-Dive',
    badgeVariant: 'neutral',
    duration: '5 Days / 4 Nights',
    days: 5,
    rating: 4.92,
    reviewsCount: 64,
    routeSummary: 'Anuradhapura • Polonnaruwa • Dambulla Caves • Kandy',
    highlights: [
      'VIP Access to Sacred Ceremonies',
      'Expert Architectural Historian Guide',
    ],
    priceUsd: 980,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBuCAHgpmJ4QmnHOd0HH802UhDCuF3cIVRQemwCVlUvlPlqzvPwmVi06yA9a3KXDl3n2OiEPBGKP2La5i5Sr9vcNvKtWkRnbfeVPZKkcBfUCitrI7UlqRbwtgQ3AakbNfWkWM9R3T1WbvXZ73hUQ7QKIPxP8miJ5-eE6r7K5fD_aiXp16oLm-jIJe-o51yctofxmL24SoHpV3SQJoIoGCdM9pLzFxwSytxFdKfE6qM',
    imageAlt: 'Ancient brick stupa Ruwanwelisaya in Anuradhapura Sri Lanka',
    category: 'Heritage & Culture',
    region: 'triangle',
    experienceFocus: 'heritage',
    overview:
      'Walk across two millennia of hydraulic engineering, colossal brick stupas, and living monastic sanctuaries in the company of a specialist architectural historian.',
    inclusions: [
      '4 nights in boutique heritage sanctuaries & lakefront lodges',
      'Specialist architectural & Buddhist art historian guide',
      'Private chauffeur-driven executive sedan or SUV',
      'VIP cultural permits & sunrise meditation access',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Sacred City of Anuradhapura',
        location: 'Colombo → Anuradhapura',
        description:
          'Travel north to the ancient capital of Anuradhapura. Evening white-lotus offering at Ruwanwelisaya and the sacred Sri Maha Bodhi tree.',
        stay: 'Ulagalla Resort / Taru Villas Maia',
      },
      {
        day: 2,
        title: 'Mihintale & Medieval Polonnaruwa',
        location: 'Anuradhapura → Polonnaruwa',
        description:
          'Sunrise climb at Mihintale, cradle of Sri Lankan Buddhism, followed by afternoon cycling through Polonnaruwa’s royal quadrangles and Gal Vihara.',
        stay: 'Ekho Lake House Polonnaruwa',
      },
      {
        day: 3,
        title: 'Sigiriya Sky Citadel',
        location: 'Polonnaruwa → Sigiriya',
        description:
          'Explore the hydraulic water gardens and summit of Sigiriya Rock before an evening conversation with a local folklorist.',
        stay: 'Aliya Resort & Spa',
      },
      {
        day: 4,
        title: 'Dambulla Rock Temple & Royal Kandy',
        location: 'Dambulla → Kandy',
        description:
          'Marvel at 153 Buddha statues inside Dambulla’s cave sanctuaries, continuing into Kandy for the evening Temple of the Tooth ceremony.',
        stay: 'Kings Pavilion Kandy',
      },
      {
        day: 5,
        title: 'Return to Colombo',
        location: 'Kandy → Colombo',
        description:
          'Morning craft workshop visits and scenic descent back to Colombo.',
        stay: 'Departure Transfer',
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'wildlife-safari',
    title: 'Wildlife Safari',
    emoji: '🐘',
    iconBgClass: 'bg-secondary-container text-on-secondary-container',
    description:
      'Private open-top 4x4 safaris in Yala, Udawalawe & Wilpattu led by certified wildlife naturalists.',
    locations: 'Yala • Minneriya',
    detailCopy:
      'Skip crowded convoy tracks. Our master naturalists time your entry into lesser-visited park sectors for intimate sightings of leopards, sloth bears, and the seasonal Minneriya elephant gathering.',
    rhythmKey: 'Wild & Safari',
    durationNote: 'Half-Day to 4-Day Circuits',
  },
  {
    id: 'mountain-adventures',
    title: 'Mountain Adventures',
    emoji: '🏔️',
    iconBgClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    description:
      'Sunrise hikes to Little Adam’s Peak, Ella Rock, and the mist-laden Knuckles Mountain Forest Reserve.',
    locations: 'Ella • Knuckles',
    detailCopy:
      'Traverse cloud-forest ridgelines with mountain guides who know every hidden waterfall pool, cardamom trail, and panoramic sunrise ledge.',
    rhythmKey: 'Scenic & Relaxed',
    durationNote: 'Guided Day Treks',
  },
  {
    id: 'secluded-beaches',
    title: 'Secluded Beach Escapes',
    emoji: '🌊',
    iconBgClass: 'bg-surface-container-high text-secondary',
    description:
      'Undiscovered coves, sea turtle nesting shores in Tangalle, and pristine white-sand sanctuaries in Nilaveli.',
    locations: 'Tangalle • Mirissa',
    detailCopy:
      'Whether chasing calm east-coast reefs from May to September or dramatic southern headlands from November to April, we pair you with quiet oceanfront villas.',
    rhythmKey: 'Beach Sanctuary',
    durationNote: '2–5 Night Villa Stays',
  },
  {
    id: 'tea-heritage',
    title: 'Tea Plantation Heritage',
    emoji: '🍃',
    iconBgClass: 'bg-primary-fixed text-on-primary-fixed',
    description:
      'Pluck two leaves and a bud alongside master harvesters, followed by vintage factory cuppings in Hatton.',
    locations: 'Hatton • Nuwara Eliya',
    detailCopy:
      'Go behind the scenes of single-origin Ceylon Silver Tips and Orange Pekoe production with resident estate planters, ending with high tea on bungalow verandas.',
    rhythmKey: 'Scenic & Relaxed',
    durationNote: 'Full Estate Experience',
  },
  {
    id: 'sacred-heritage',
    title: 'Living Sacred Heritage',
    emoji: '🏛️',
    iconBgClass: 'bg-surface-container-highest text-primary',
    description:
      'Monastic cave frescoes in Dambulla, private evening puja ceremonies, and sacred Bodhi tree blessings.',
    locations: 'Anuradhapura • Sigiriya',
    detailCopy:
      'Experience living 2,300-year-old spirituality respectfully and intimately—guided by local scholars who illuminate symbolism, architecture, and ritual.',
    rhythmKey: 'Culture & Forts',
    durationNote: 'Curated Cultural Access',
  },
  {
    id: 'scenic-rail',
    title: 'Scenic Mountain Rail',
    emoji: '🚂',
    iconBgClass: 'bg-secondary-container text-on-secondary-container',
    description:
      'Reserved first-class observation carriages through eucalyptus forests, misty valleys, and tea bridges.',
    locations: 'Kandy to Ella Route',
    detailCopy:
      'We handle coveted advance ticket reservations in observation or first-class coaches while your chauffeur transports your luggage ahead to meet you at Ella station.',
    rhythmKey: 'Scenic & Relaxed',
    durationNote: 'Guaranteed Seat Booking',
  },
  {
    id: 'culinary-masterclass',
    title: 'Clay Pot Culinary Masterclass',
    emoji: '🍛',
    iconBgClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    description:
      'Traditional woodfire cooking masterclasses with village grandmothers, grinding whole cardamom & coconut.',
    locations: 'Galle • Habarana',
    detailCopy:
      'Source morning spices at rural markets before learning heirloom techniques for clay-pot fish ambul thiyal, fresh egg hoppers, and hand-ground pol sambol.',
    rhythmKey: 'Culture & Forts',
    durationNote: '3–4 Hour Immersion',
  },
  {
    id: 'surfing-ocean',
    title: 'Surfing & Ocean Expeditions',
    emoji: '🏄',
    iconBgClass: 'bg-surface-container-high text-secondary',
    description:
      'World-class point breaks in Arugam Bay, gentle beginner longboard swells in Weligama, and reef snorkeling.',
    locations: 'Arugam Bay • Weligama',
    detailCopy:
      'Private surf coaching, ethical marine biologist blue-whale charters, and stand-up paddleboarding across calm mangrove lagoons.',
    rhythmKey: 'Beach Sanctuary',
    durationNote: 'Private Boat & Surf Coaching',
  },
];

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: 'best-places-2026',
    tag: 'Itinerary Guide',
    date: 'March 2026',
    readTime: '7 min read',
    title: 'Best Places to Visit in Sri Lanka (2026 Edition)',
    excerpt:
      'From the remote beaches of Nilaveli to the dramatic escarpment of World’s End in Horton Plains.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBydu9pDz6A3alOTDstrv2iTciFPxBXw2EKiXk0pFiUw1XnYaCQUKAtED3d0QPNWEQkmkAm6zn7SMjC33d2UsXPF8Nh7ln3HOkxfBVKbggIxCGtX0yCi8kmu_JkrRRbB2RLA6-r3AGAfoAnkJySUBfVJ1scHqEHbuDMQqBlZOvjObsO_opqFur6T-73U_DnaPwVdI6xG-t_6NwwumZxyWhs8Iw_IlbqbC6SaaALJJk',
    imageAlt: 'Scenic panoramic shot of Ella valley with clouds rolling across peaks',
    author: 'Kavinda Perera, Lead Route Architect',
    sections: [
      {
        heading: '1. The Cultural Triangle & Sigiriya',
        body: 'Begin in the island’s northern heartland where 5th-century Sigiriya rises dramatically out of monsoon forest. Pair the Lion Rock ascent with tranquil lakeside cycling in Polonnaruwa and dawn meditations beneath Anuradhapura’s ancient stupas.',
      },
      {
        heading: '2. The Misty Tea Highlands',
        body: 'Climb from Kandy into Hatton, Nuwara Eliya, and Ella. Staying inside a restored planter’s bungalow lets you wake to mist drifting across tea ridges before boarding the scenic mountain train.',
      },
      {
        heading: '3. Wild Reserves & The Southern Bastion',
        body: 'Spot leopards in Yala or elephants in Udawalawe before ending your journey inside the 17th-century coral walls of Galle Fort and the golden bays of Mirissa and Tangalle.',
      },
    ],
    keyTakeaways: [
      'Allow at least 7–10 days to experience highlands, heritage, and coast without rushing.',
      'Book Kandy–Ella panoramic train seats 30+ days ahead during peak winter months.',
      'Combine one major national park with a heritage stay for ideal pacing.',
    ],
  },
  {
    id: 'weather-monsoon-guide',
    tag: 'Weather & Seasons',
    date: 'February 2026',
    readTime: '5 min read',
    title: 'Best Time to Visit Sri Lanka: Weather & Monsoon Guide',
    excerpt:
      'Understanding the two distinct microclimates to ensure clear skies throughout your trip.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBbBZ2oM6853G3huJF4z7HDCfXtD2x2XUl2sFOeja7Zs-hOcKOdXzAMZ1xSTvTs5gg_PzMXBHWAIbpC0cmE0T2UK-DMocVlI_ePCrRkHlx72F-nOVAqhbXOgEfJudCVgqH6yxxPIndfckvlzktTTJ2Yo3yp-3zs7Is9LWF7k84P_xkEd7RlB_GiKBexGUTIWsQDMQ512IRM1uiiQu_yxSJ2ucQx8zBxXpG3tnvYzkE',
    imageAlt: 'Tropical coastline in Sri Lanka with golden sun ray breaking through palm fronds',
    author: 'Amaya Senanayake, Regional Climatology Advisor',
    sections: [
      {
        heading: 'Two Monsoons Mean Year-Round Sunshine',
        body: 'Unlike single-season destinations, Sri Lanka enjoys sunshine somewhere on the island every month of the year thanks to alternating Yala (May–August) and Maha (October–January) monsoons.',
      },
      {
        heading: 'December to April: West & South Coast Peak',
        body: 'This is prime weather for Galle Fort, Bentota, Mirissa blue-whale migrations, and clear mornings in the Central Highlands.',
      },
      {
        heading: 'May to September: East Coast & Gathering Season',
        body: 'Head east to Trincomalee, Nilaveli, Pasikudah, and Arugam Bay’s surf breaks—while Minneriya hosts the famous Gathering of wild elephants.',
      },
    ],
    keyTakeaways: [
      'Dec–Apr favors the South/West coasts and Hill Country.',
      'May–Sep favors Trincomalee, Nilaveli, Arugam Bay & Minneriya.',
      'Shoulder months (April & September) often deliver warm sunshine with fewer visitors.',
    ],
  },
  {
    id: 'food-beyond-kottu',
    tag: 'Culinary Story',
    date: 'January 2026',
    readTime: '6 min read',
    title: 'Sri Lankan Food You Must Try: 12 Dishes Beyond Kottu',
    excerpt:
      'Black pepper crab, freshly made egg hoppers, pol sambol, and village clay pot curries.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB6Ep38JUd_GDE-0XrdNBPQqP8J5Wklp8ZEGep0RI2aM5jAaCDGW8yByI2VTy3Dv6rb4b_StFCLd5Gq6skgJrOo04E0oEEFVzwGLrw7hO9BL9hV6ZzVqQw1y6y4gT6v85Tciw48HML4TaWc9BQSr5Ar7i0v30v8blF7oyy67GnkFvmxwp-G5AYaWf4z1_R36sYjUn_f_1Ym9xDcM7KiP52uRNgWMFIvUafd23KZhjU',
    imageAlt: 'Traditional Sri Lankan hopper meal served in clay pots with curries',
    author: 'Chef Dilshan Fernando, Culinary Curator',
    sections: [
      {
        heading: 'Morning Hoppers & Kiribath',
        body: 'Crisp lace-edged bowl-shaped appa (egg hoppers) paired with caramelized lunu miris onion relish and fragrant coconut milk rice set the tone for Ceylon mornings.',
      },
      {
        heading: 'Southern Clay-Pot Seafood',
        body: 'From sour-tangy Ambul Thiyal goraka-cured tuna in Galle to Negombo lagoon black pepper crab, coastal cooking celebrates fresh catch and roasted whole spices.',
      },
      {
        heading: 'Hill Country Estate Teas & Buffalo Curd',
        body: 'End woodland lunches with creamy clay-pot buffalo curd drizzled in wild kithul palm treacle alongside a freshly brewed pot of highland Orange Pekoe.',
      },
    ],
    keyTakeaways: [
      'Ask for clay-pot village rice & curry with 6+ seasonal vegetable preparations.',
      'Try Jaffna-style crab curry or Ambul Thiyal along the coast.',
      'Enjoy kithul treacle and buffalo curd in the southern interior.',
    ],
  },
  {
    id: 'ultimate-7-day-route',
    tag: 'Master Plan',
    date: 'January 2026',
    readTime: '8 min read',
    title: 'The Ultimate 7-Day Sri Lanka Route: Highlands to Coast',
    excerpt:
      'The most efficient sequence to experience ancient Sigiriya, hill country rail, and historic Galle.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuADyJ4KgwQmWylVowc6R0FS69uenBZcpQP-_tfB2ZxsX0ds30fj63CDOKT0Ks3_G-PfjJD8TlYxUAEc8Xl09OLsK45xGRyRBPLrpARwYMr4Q4Eqj4DwO2ad87CM5ztssTNjrLggKJCoRfvLWyq-08RTwEjy1fmK1lhmGu-HXr0ZiyvJjE2UUgTS7ztASb0k-V2Jq68MpEuuFzSR6xDa5piI2QR9-ofCkS8nBQ9laAk',
    imageAlt: 'Blue passenger train winding through emerald tea hills in Nuwara Eliya',
    author: 'PRI Travels Editorial Desk',
    sections: [
      {
        heading: 'Days 1–2: Cultural Triangle Base',
        body: 'Minimize hotel hopping by anchoring two nights near Sigiriya, allowing relaxed morning explorations of Lion Rock and Polonnaruwa.',
      },
      {
        heading: 'Days 3–5: Kandy & The Mountain Rail',
        body: 'Head into Kandy’s sacred foothills before climbing into tea country and riding the panoramic rail line into Ella.',
      },
      {
        heading: 'Days 6–7: Southern Ramparts & Express Return',
        body: 'Use the Southern Expressway from Galle back to Colombo Airport to enjoy a full final morning on the ramparts without travel stress.',
      },
    ],
    keyTakeaways: [
      'Travel clockwise (Sigiriya → Kandy → Ella → Galle) for shortest driving legs.',
      'Let your chauffeur transport main luggage while you ride the scenic train hands-free.',
    ],
  },
  {
    id: 'best-beaches-sri-lanka',
    tag: 'Coastal Guide',
    date: 'December 2025',
    readTime: '4 min read',
    title: 'Best Beaches in Sri Lanka: From Mirissa to Nilaveli',
    excerpt:
      'Where to find calm swimming bays, vibrant coral reefs, and silent clifftop sanctuaries.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD0IHo1N-APzkEA6aQZ0MKprhYFG3LsWeCHzHeFpqtN-xUQf6NKwWe7Imo0DjzElVqI_f-duxO0tztOjm7nx33_jXbYFcIG9JMQKsGkNe1TNKClZ-Zo1Es5C1eH9wYJtHmPz4BH8CMFlNK56yQj3nKXzTntXk8SMm9_y044rCKKtTnrQq0ZY3H1tnTRk7hz5peucwKM_lca7OWlo3119o2-6R-ufZ-1xC4x5oC_pwA',
    imageAlt: 'Untouched sandy beach cove with curved palm trees in Tangalle Sri Lanka',
    author: 'Nadia Wijesinghe, Coastal Specialist',
    sections: [
      {
        heading: 'Tangalle & Mawella: Quiet Luxury',
        body: 'Long golden arcs shaded by swaying palms, ideal for travelers seeking private cliffside pools and sea turtle nesting grounds.',
      },
      {
        heading: 'Weligama & Mirissa: Reefs & Whales',
        body: 'Gentle longboard bays paired with deep offshore waters that host migrating blue whales every winter.',
      },
      {
        heading: 'Nilaveli & Pigeon Island: Summer Clarity',
        body: 'When southwest swells rise mid-year, the northeast coast turns glass-calm for reef snorkeling and barefoot island lounging.',
      },
    ],
    keyTakeaways: [
      'Choose Tangalle or Bentota for quiet villa seclusion.',
      'Choose Weligama for beginner-friendly surf swells.',
      'Visit Nilaveli & Pasikudah between May and September.',
    ],
  },
  {
    id: 'safari-guide-parks',
    tag: 'Wildlife Fieldwork',
    date: 'November 2025',
    readTime: '6 min read',
    title: 'Sri Lanka Safari Guide: Yala vs Wilpattu vs Udawalawe',
    excerpt:
      'Detailed comparison of crowds, leopard sightings, elephant herds, and seasonal timings.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJrvF770pMs9-6pRptJ0kpP2mfrXDAZWgKZsQJmRvRdaAepKJ3BWWtqL_HF9FcVV1-l0CUBRmLmMlKAQkUYoIn6hM8XWA9RfoNzC31SuOSMP5D8Gk5RKXrCMKv6WSuMN11Wa4BKWvVB3Au0G6qrrlj5orsz4EsQXH5-l9k6knuZIc5OKBFSIPNiITiKBc239uazAEpjzKRzDM8PoXqHI8FvAxtYXD2bnzYpEHMVJY',
    imageAlt: 'Safari jeep viewing wild elephants in Udawalawe National Park',
    author: 'Rohan De Silva, Master Naturalist',
    sections: [
      {
        heading: 'Yala National Park: Leopard Capital',
        body: 'Famous for the highest density of leopards in the world. Choose Block 5 or dawn entry in Block 1 with a seasoned tracker for serene encounters.',
      },
      {
        heading: 'Wilpattu: Mist-Draped Villus & Solitude',
        body: 'Sri Lanka’s largest and oldest park offers natural sand-rimmed lakes (villus) and far fewer jeeps—ideal for unhurried leopard and sloth bear tracking.',
      },
      {
        heading: 'Udawalawe: Guaranteed Elephant Herds',
        body: 'Wide open savannahs around Udawalawe Reservoir make elephant sightings almost guaranteed every single drive, especially for families.',
      },
    ],
    keyTakeaways: [
      'Pick Yala for dramatic rocky outcrops and peak leopard sightings.',
      'Pick Wilpattu for tranquil wilderness and low vehicle density.',
      'Pick Udawalawe for close-up Asian elephant families.',
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 'elena',
    name: 'Elena Rostova',
    meta: 'Zurich, Switzerland • 10-Day Custom Trip',
    quote:
      '“PRI Travels made our Sri Lankan journey completely unforgettable. Everything was flawlessly organized, from airport pickup in Colombo to our final sunset in Galle. The tea plantation bungalow in Hatton felt like something out of a classic colonial novel.”',
    avatarImage: BRAND_IMAGES.profile,
    initials: 'ER',
    initialsClass: '',
  },
  {
    id: 'vance',
    name: 'Marcus & Sarah Vance',
    meta: 'Melbourne, Australia • Wild Sri Lanka Safari',
    quote:
      '“Our chauffeur guide Dinesh felt like family within hours. Navigating the mountain passes to Ella with two kids was seamless, and spotting three leopards in Yala was pure magic. We will never use anyone else in Sri Lanka.”',
    avatarImage: '',
    initials: 'MV',
    initialsClass: 'bg-secondary-container text-on-secondary-container',
  },
  {
    id: 'david',
    name: 'David Chen',
    meta: 'Singapore • 7-Day Coastal Highlights',
    quote:
      '“The bespoke boutique villas they booked blew us away. Seamless WhatsApp concierge communication whenever we wanted to change lunch plans or add a private surf instructor. World-class island execution.”',
    avatarImage: '',
    initials: 'DC',
    initialsClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
  },
];
