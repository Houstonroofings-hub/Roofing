export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface RoofingProject {
  slug: string;
  title: string;
  category:
    | "Roof Repairs"
    | "New Roofs"
    | "Flat Roofing"
    | "Fascias & Guttering"
    | "Chimney & Leadwork";
  location: string;
  summary: string;
  challenge: string;
  workCompleted: string[];
  materialsUsed: string[];
  outcome: string;
  coverImage: string;
  coverImageAlt: string;
  beforeImage?: string;
  beforeLabel?: string;
  afterImage?: string;
  afterLabel?: string;
  gallery?: ProjectGalleryImage[];
  videoSrc?: string;
  videoPoster?: string;
  videoCaption?: string;
  isPlaceholder: boolean;
}

export const PROJECTS: RoofingProject[] = [
  {
    slug: "grey-interlocking-tile-reroof-west-yorkshire",
    title: "Full Strip & Charcoal Grey Tile Re-Roof",
    category: "New Roofs",
    location: "West Yorkshire",
    summary:
      "Complete roof strip-back, breathable membrane and treated batten installation, roof window flashing, and charcoal grey interlocking tiles across a terraced home.",
    challenge:
      "Ageing existing coverings and perished underlay across a main pitched elevation required stripping back cleanly to the rafters to renew weatherproofing and loft ventilation.",
    workCompleted: [
      "Scaffold access erected safely along the terraced elevation and chimneys",
      "Old tiles and perished underlay stripped and cleared from site",
      "Continuous breathable roofing membrane, eaves support trays, and graded treated battens installed",
      "Charcoal grey concrete interlocking tiles laid across the full pitch and neatly cut around the roof window",
    ],
    materialsUsed: [
      "Charcoal grey interlocking concrete roof tiles",
      "Breathable vapour-permeable roofing membrane",
      "Graded preservative-treated timber battens",
      "Eaves protection trays & roof window flashing kit",
    ],
    outcome:
      "Weather-tight pitched roof finished cleanly to surrounding chimney stacks and neighbouring properties.",
    coverImage: "/images/projects/grey-reroof-finished-slope.jpg",
    coverImageAlt:
      "Completed charcoal grey interlocking roof tiles fitted beside a brick chimney and roof window",
    beforeImage: "/images/projects/grey-reroof-membrane-battens.jpg",
    beforeLabel: "During Installation (Membrane & Battens)",
    afterImage: "/images/projects/grey-reroof-finished-slope.jpg",
    afterLabel: "Completed Tiled Slope & Skylight Detail",
    gallery: [
      {
        src: "/images/projects/grey-reroof-membrane-battens.jpg",
        alt: "Stripped roof pitch fitted with breathable underlay and treated timber battens",
        caption: "1. Stripped back to rafters with breathable membrane & new battens",
      },
      {
        src: "/images/projects/grey-reroof-loading-tiles.jpg",
        alt: "Charcoal grey roof tiles loaded cleanly across the pitched roof battens",
        caption: "2. Loading tiles evenly across scaffolded slope",
      },
      {
        src: "/images/projects/grey-reroof-pitch-progress.jpg",
        alt: "Installing charcoal interlocking roof tiles up toward brick chimney stacks",
        caption: "3. Course-by-course tiling towards the chimney stack",
      },
      {
        src: "/images/projects/grey-reroof-finished-slope.jpg",
        alt: "Finished charcoal grey tile roof beside pitched roof window",
        caption: "4. Neat tile alignment around skylight and adjoining roof",
      },
    ],
    videoSrc: "/images/projects/grey-tile-reroof-walkthrough.mp4",
    videoPoster: "/images/projects/grey-reroof-finished-slope.jpg",
    videoCaption:
      "On-site walkthrough along the scaffold showing newly laid charcoal tiles, breathable membrane eaves detailing, and skylight weathering.",
    isPlaceholder: false,
  },
  {
    slug: "hipped-terracotta-reroof-and-dry-ridge-west-yorkshire",
    title: "Hipped Pitched Re-Roof & Dry-Fix Ridge System",
    category: "New Roofs",
    location: "West Yorkshire",
    summary:
      "Full hipped roof refurbishment featuring PermaVent breathable underlay, treated timber battens, terracotta roof tiles, and mechanically fixed ridge tiles.",
    challenge:
      "Worn roof coverings and mortar-bedded ridges needed upgrading to a modern breathable roof build with reliable mechanical ridge and hip retention against Pennine gusts.",
    workCompleted: [
      "Existing roof coverings stripped cleanly to inspect timber framing and hip rafters",
      "PermaVent breathable membrane and new treated battens laid straight across all hip faces",
      "Terracotta double-profile roof tiles loaded and fitted with crisp mitred hip cuts",
      "Mechanically secured dry-fix ridge system installed to prevent mortar cracking",
    ],
    materialsUsed: [
      "PermaVent breathable roofing membrane",
      "Treated timber tiling battens",
      "Terracotta profiled concrete roof tiles",
      "Mechanically clamped dry-fix ridge system",
    ],
    outcome:
      "Crisp, uniform hipped roof lines with ventilated mechanical ridge fixings built for long-term wind uplift resistance.",
    coverImage: "/images/projects/terracotta-reroof-dry-ridge.jpg",
    coverImageAlt:
      "Completed terracotta tiled hipped roof with mechanically clipped dry-fix ridge tiles",
    beforeImage: "/images/projects/terracotta-reroof-membrane.jpg",
    beforeLabel: "Membrane & Battens Installed",
    afterImage: "/images/projects/terracotta-reroof-complete.jpg",
    afterLabel: "Completed Tiled Slope & Roof Window",
    gallery: [
      {
        src: "/images/projects/terracotta-reroof-membrane.jpg",
        alt: "PermaVent breathable underlay and treated battens fitted across hipped roof",
        caption: "1. PermaVent breathable underlay & treated battens",
      },
      {
        src: "/images/projects/terracotta-reroof-tiling.jpg",
        alt: "Terracotta roof tiles stacked along battens ready for laying",
        caption: "2. Loaded terracotta tiles ready to lay",
      },
      {
        src: "/images/projects/terracotta-reroof-dry-ridge.jpg",
        alt: "Close-up of straight terracotta courses and mechanically clamped ridge tiles",
        caption: "3. Clamped dry-fix ridge detail",
      },
      {
        src: "/images/projects/terracotta-reroof-complete.jpg",
        alt: "Full terracotta tiled elevation with fitted roof window",
        caption: "4. Finished elevation & roof window surround",
      },
    ],
    isPlaceholder: false,
  },
  {
    slug: "extension-flat-roof-osb-deck-and-mineral-felt",
    title: "Rear Extension Flat Roof Deck & Mineral Felt Upgrade",
    category: "Flat Roofing",
    location: "West Yorkshire",
    summary:
      "Stripped split extension felt down to damaged boards, replaced structural OSB decking, and installed a heavy-duty grey mineral felt flat roof system.",
    challenge:
      "Split felt laps and failed wall abutment detailing had allowed moisture beneath the surface, saturating the old roof boards.",
    workCompleted: [
      "Old blistered felt and water-damaged deck boards stripped completely",
      "Structural OSB3 roof decking laid evenly across joists and securely fixed",
      "Multi-layer torch-on waterproofing installed with heavy-duty grey mineral cap sheet",
      "Abutment brickwork junction and perimeter drip trims dressed cleanly",
    ],
    materialsUsed: [
      "Structural OSB3 tongue-and-groove decking",
      "Torch-on reinforced underlay & mineral cap sheet",
      "Perimeter drip trims & abutment flashing",
    ],
    outcome:
      "Solid, level, and completely weather-tight extension flat roof ready for years of Yorkshire rain.",
    coverImage: "/images/projects/flat-roof-finished.jpg",
    coverImageAlt:
      "Newly installed heavy-duty grey mineral felt flat roof on a residential rear extension",
    beforeImage: "/images/projects/flat-roof-before-stripped.jpg",
    beforeLabel: "Before (Failed Felt & Damp Boards)",
    afterImage: "/images/projects/flat-roof-finished.jpg",
    afterLabel: "Completed Mineral Felt Extension Roof",
    gallery: [
      {
        src: "/images/projects/flat-roof-before-stripped.jpg",
        alt: "Perished extension flat roof felt stripped back revealing damp timber boards",
        caption: "1. Perished felt and damp existing boards stripped",
      },
      {
        src: "/images/projects/flat-roof-new-osb-deck.jpg",
        alt: "New structural OSB timber decking installed on extension joists",
        caption: "2. New structural OSB decking fitted cleanly",
      },
      {
        src: "/images/projects/flat-roof-torch-on-felt.jpg",
        alt: "Laying reinforced waterproof felt system across new extension deck",
        caption: "3. Fitting reinforced flat roof waterproofing layers",
      },
      {
        src: "/images/projects/flat-roof-finished.jpg",
        alt: "Completed flat roof finish with crisp grey mineral cap sheet",
        caption: "4. Completed mineral cap sheet flat roof",
      },
    ],
    isPlaceholder: false,
  },
  {
    slug: "bay-window-tile-hip-and-lead-apron-flashing",
    title: "Bay Roof Tiling, Dry-Fix Hips & Lead Apron Flashing",
    category: "Chimney & Leadwork",
    location: "West Yorkshire",
    summary:
      "Renewal of front bay roof flat-profile tiles with mechanically secured dry-fix hip ridges and dressed lead apron flashing tucked beneath the upper window sill.",
    challenge:
      "Exposed bay roofs beneath first-floor windows rely heavily on watertight apron flashing and secure hip ridges to prevent water running behind front brickwork.",
    workCompleted: [
      "Bay slope re-tiled in neat brown flat-profile tiles",
      "Mechanically clipped dry-fix hip ridge caps installed cleanly on both hips",
      "New dressed lead apron and side cheek flashings neatly chased and sealed under the sill",
    ],
    materialsUsed: [
      "Milled lead sheet apron & side flashings",
      "Brown flat-profile roof tiles",
      "Mechanically clamped dry-fix hip system",
    ],
    outcome:
      "Clean, low-maintenance front elevation finish with positive lead weatherproofing beneath the window sill.",
    coverImage: "/images/projects/bay-lead-apron-closeup.jpg",
    coverImageAlt:
      "Fresh lead apron flashing dressed cleanly beneath brick sill beside dry-fix hip ridge tiles",
    gallery: [
      {
        src: "/images/projects/bay-lead-apron-closeup.jpg",
        alt: "Close-up of dressed lead apron flashing and dry-fix hip ridge junction",
        caption: "Close-up of dressed lead apron & clamped hip ridge",
      },
      {
        src: "/images/projects/bay-lead-apron-overview.jpg",
        alt: "Full bay roof elevation showing symmetrical dry-fix hips and tiled slope",
        caption: "Symmetrical bay roof overview from above",
      },
    ],
    isPlaceholder: false,
  },
  {
    slug: "ridge-tile-rebedding-and-mortar-repair",
    title: "Ridge Tile Re-Bedding & Weather-Pointed Mortar Repair",
    category: "Roof Repairs",
    location: "West Yorkshire",
    summary:
      "Removal of loose, frost-cracked ridge bedding mortar, followed by clean re-bedding and smooth weather-pointed mortar joints along the main ridge line.",
    challenge:
      "Deep cracks and missing sections of old bedding mortar left half-round ridge tiles vulnerable to wind lift and rainwater entry along the apex.",
    workCompleted: [
      "Cleared away crumbling mortar, moss, and debris along the ridge line",
      "Inspected and re-seated existing concrete ridge tiles securely",
      "Re-bedded and struck smooth mortar joints evenly on both sides of the ridge",
    ],
    materialsUsed: [
      "Fibre-reinforced weather-resistant ridge mortar mix",
      "Existing sound concrete half-round ridge tiles",
    ],
    outcome:
      "A solid, cleanly pointed ridge line keeping driving rain out while retaining the original roof match.",
    coverImage: "/images/projects/ridge-repair-after-pointed.jpg",
    coverImageAlt:
      "Freshly bedded and smoothly weather-pointed ridge tiles along a pitched roof",
    beforeImage: "/images/projects/ridge-repair-before-cracked.jpg",
    beforeLabel: "Before (Cracked & Perished Ridge Mortar)",
    afterImage: "/images/projects/ridge-repair-after-pointed.jpg",
    afterLabel: "After (Freshly Bedded & Pointed Ridge)",
    isPlaceholder: false,
  },
];

export function getProjectBySlug(slug: string): RoofingProject | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
