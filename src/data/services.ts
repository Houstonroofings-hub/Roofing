import type { WhatsAppContextKey } from "@/lib/whatsapp";

export interface ServiceProblem {
  title: string;
  description: string;
}

export interface ServiceMaterial {
  name: string;
  summary: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface RoofingService {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  navLabel: string;
  navSummary: string;
  whatsappContext: WhatsAppContextKey;
  seoTitle: string;
  seoDescription: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubcopy: string;
  cardSummary: string;
  heroImage: string;
  heroImageAlt: string;
  imagePlaceholderLabel?: string;
  introHeading: string;
  introParagraphs: string[];
  commonProblems: ServiceProblem[];
  workHeading: string;
  workParagraphs: string[];
  materialsHeading: string;
  materials: ServiceMaterial[];
  processSteps: ServiceStep[];
  relatedProjectCategories: string[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
}

export const SERVICES: RoofingService[] = [
  {
    slug: "roof-repairs-leeds",
    href: "/roof-repairs-leeds/",
    title: "Roof Repairs Across Mirfield, Cleckheaton, Brighouse & Leeds",
    shortTitle: "Roof Repairs",
    navLabel: "Roof Repairs",
    navSummary: "Slipped tiles, leaks, storm damage & flashing",
    whatsappContext: "roof-repairs",
    seoTitle: "Roof Repairs Mirfield, Cleckheaton, Brighouse & Leeds | Slate & Tile Fixes",
    seoDescription:
      "Reliable roof repairs across Mirfield, Liversedge, Heckmondwike, Gomersal, Cleckheaton, Brighouse, and Leeds for slipped tiles, leaks, storm damage, and flashing.",
    heroEyebrow: "Mirfield · Cleckheaton · Brighouse · Leeds",
    heroHeadline: "Roof Repairs Across Mirfield, Brighouse & Leeds",
    heroSubcopy:
      "Practical, lasting repairs for slipped tiles, roof leaks, storm damage, and worn flashing across Spen Valley, Calderdale, and Leeds.",
    cardSummary:
      "Roof inspections, leak detection, ridge & verge repointing, slipped slates or tiles, and weathered lead flashing repairs.",
    heroImage: "/images/placeholders/roof-repairs.jpg",
    heroImageAlt: "Pitched slate and clay tile roof valley repair detail",
    introHeading: "Diagnosing and fixing roof faults early",
    introParagraphs: [
      "Most domestic roof problems start small: a slipped Welsh slate after winter winds, cracked mortar along a ridge line, or tired lead flashing around a dormer or abutment wall. Left unaddressed, even minor water ingress can dampen loft timbers, insulation, and internal plasterwork.",
      "We assess each roof honestly before recommending work. Where a targeted repair will solve the problem safely and properly, we quote for the repair rather than pushing unnecessary replacement.",
    ],
    commonProblems: [
      {
        title: "Broken, cracked, or slipped tiles & slates",
        description:
          "Single missing slates or frost-damaged concrete tiles leave felt and battens exposed to wind-driven rain.",
      },
      {
        title: "Roof leaks & loft dampness",
        description:
          "Water staining on bedroom ceilings, damp rafters, or dripping in heavy rain traced back to its actual entry point.",
      },
      {
        title: "Storm & high-wind damage",
        description:
          "Lifted ridge tiles, dislodged verge mortar, or debris impact following severe West Yorkshire weather.",
      },
      {
        title: "Failed lead flashing & valleys",
        description:
          "Split or lifted leadwork at roof junctions, bay windows, and valley gutters allowing water behind masonry.",
      },
      {
        title: "General roof maintenance",
        description:
          "Repointing loose ridge and hip tiles, clearing valley channels, and replacing perished underlay at eaves.",
      },
    ],
    workHeading: "What our roof repair work involves",
    workParagraphs: [
      "Every repair starts with locating the true source of water entry, because rainwater often travels down rafters or felt before appearing on a ceiling. We check tile laps, nail fixings, valley trays, and abutment flashings.",
      "Replacement slates or tiles are matched closely to your existing roof covering in size, thickness, and colour. Where mortar ridges or verges have deteriorated, we advise whether traditional lime/sand repointing or mechanically fixed dry-ridge components offer the best long-term fit.",
    ],
    materialsHeading: "Repair materials & matching options",
    materials: [
      {
        name: "Natural Welsh & Spanish Slate",
        summary:
          "Like-for-like slate replacement using copper nails or discreet lead/stainless tingles on older Yorkshire stone and slate terraces.",
      },
      {
        name: "Concrete & Clay Roof Tiles",
        summary:
          "Matched interlocking and plain tiles for post-war semi-detached, detached, and modern estate roofs.",
      },
      {
        name: "Code 4 & Code 5 Milled Lead",
        summary:
          "Correctly dressed and patinated lead flashings, soakers, and valley linings fitted with expansion allowances.",
      },
      {
        name: "Breathable Underlay & Battens",
        summary:
          "Localised eaves felt tray and graded treated timber batten repairs where perished membrane causes pooling.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Share details or photos",
        description:
          "Call, message us on WhatsApp with safe ground-level photos, or complete our quote form with your postcode.",
      },
      {
        step: "02",
        title: "Roof inspection",
        description:
          "We inspect the affected area safely to confirm the root cause rather than guessing from the ground.",
      },
      {
        step: "03",
        title: "Clear written quote",
        description:
          "You receive a straightforward written breakdown of the recommended repair and materials required.",
      },
      {
        step: "04",
        title: "Clean completion",
        description:
          "Repairs are carried out methodically, waste materials are cleared, and we explain what was fixed.",
      },
    ],
    relatedProjectCategories: ["Roof Repairs", "Chimney & Leadwork"],
    faqs: [
      {
        question: "Can you repair just a few slipped slates or tiles without replacing the whole roof?",
        answer:
          "Yes. If the underlying battens and roof structure remain sound, replacing individual slates, tiles, or flashing sections is normally the sensible option.",
      },
      {
        question: "Can I send photos of a roof leak on WhatsApp before you visit?",
        answer:
          "Yes. Clear photos from street or garden level—plus any internal ceiling dampness—help us understand the likely issue before arranging an inspection.",
      },
      {
        question: "Why does a roof leak sometimes only show during driving rain?",
        answer:
          "Wind direction pushes water underneath lifted tiles, cracked ridge mortar, or split abutment flashing that may stay dry during light vertical rain.",
      },
      {
        question: "Do you match tiles and slates on older local properties?",
        answer:
          "We source matching natural slates, clay, and concrete profiles wherever available so repairs blend cleanly with your existing roofline.",
      },
    ],
    relatedSlugs: [
      "emergency-roof-repairs-leeds",
      "chimney-repairs-leeds",
      "new-roofs-leeds",
    ],
  },
  {
    slug: "new-roofs-leeds",
    href: "/new-roofs-leeds/",
    title: "New Roofs & Replacements in Mirfield, Cleckheaton, Brighouse & Leeds",
    shortTitle: "New Roofs",
    navLabel: "New Roofs",
    navSummary: "Complete pitched slate & tiled roof replacements",
    whatsappContext: "new-roofs",
    seoTitle: "New Roofs Mirfield, Brighouse, Cleckheaton & Leeds | Re-Roofing",
    seoDescription:
      "Complete new roof installations and pitched roof replacements across Mirfield, Liversedge, Heckmondwike, Gomersal, Cleckheaton, Brighouse, and Leeds.",
    heroEyebrow: "New Roof Installations",
    heroHeadline: "New Roofs & Replacements Across West Yorkshire",
    heroSubcopy:
      "Complete strip-and-reslate or tiled roof installations engineered for Pennine weather across Mirfield, Cleckheaton, Brighouse, and Leeds.",
    cardSummary:
      "Full roof replacements and new pitched installations using natural slate, Yorkshire stone, clay, or concrete tiles plus Velux windows.",
    heroImage: "/images/placeholders/hero-leeds-roof.jpg",
    heroImageAlt:
      "Victorian Yorkshire residential house with newly installed charcoal slate roof",
    introHeading: "When a complete roof replacement makes better sense",
    introParagraphs: [
      "Every pitched roof eventually reaches the end of its serviceable life. On older homes across Mirfield, Heckmondwike, Cleckheaton, Brighouse, and Leeds, widespread nail fatigue (often called 'nail sickness'), perished bituminous felt, sagging rafters, or repeatedly slipping slates mean patching becomes false economy.",
      "A full replacement lets us strip back to the roof timbers, inspect and repair rafters where needed, install breathable membrane and treated battens, upgrade eaves ventilation, and lay a clean, weather-tight roof covering built for decades ahead.",
    ],
    commonProblems: [
      {
        title: "Widespread nail fatigue on older slate roofs",
        description:
          "Corroded iron nails cause multiple slates to slip across the roof slope despite ongoing patch repairs.",
      },
      {
        title: "Perished felt & condensation issues",
        description:
          "Brittle 1950s–1980s sarking felt tears at the eaves and restricts loft airflow, encouraging dampness.",
      },
      {
        title: "Delaminating or frost-spalled tiles",
        description:
          "Ageing concrete or clay tiles absorbing water and flaking across large sections of the roof.",
      },
      {
        title: "Extensions, loft conversions & new builds",
        description:
          "New pitched roofs matched seamlessly into existing house materials and boundary junctions.",
      },
    ],
    workHeading: "How a full roof installation is carried out",
    workParagraphs: [
      "Safe access comes first: full scaffolding and edge protection are arranged to protect both the workforce and your property. We strip old coverings systematically in manageable sections so the building remains protected against sudden rain.",
      "Once stripped, we check timber rafters, wall plates, and chimney masonry, install modern vapour-permeable membrane, eaves support trays, and graded battens, then set out your chosen slate or tile system with dry-ridge, dry-verge, and code-compliant leadwork.",
    ],
    materialsHeading: "Roofing systems & materials available",
    materials: [
      {
        name: "Natural Slate (Welsh & Imported)",
        summary:
          "Traditional appearance ideal for Victorian and Edwardian stone terraces, villas, and period homes across Kirklees, Calderdale, and Leeds.",
      },
      {
        name: "Interlocking Concrete Tiles",
        summary:
          "Durable, cost-effective profiles suited to semi-detached, detached, and post-war properties.",
      },
      {
        name: "Plain & Pantile Clay Profiles",
        summary:
          "Warm, heritage-friendly finishes with strong colour retention across steeper pitched roofs.",
      },
      {
        name: "Yorkshire Stone & Traditional Slate",
        summary:
          "Matched Yorkshire stone slabs, natural Welsh slate, dry ridge and dry verge systems, and Velux roof window installations.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Initial enquiry",
        description:
          "Tell us about your property type, roof age, and whether you prefer slate or tile.",
      },
      {
        step: "02",
        title: "Survey & roof measurement",
        description:
          "We inspect the exterior roofline and loft space where accessible to check structure and ventilation.",
      },
      {
        step: "03",
        title: "Itemised quotation",
        description:
          "Clear written specification covering scaffolding, materials, leadwork, roofline details, and waste removal.",
      },
      {
        step: "04",
        title: "Planned installation",
        description:
          "Agreed start date, clean site management throughout, and a final walkthrough upon completion.",
      },
    ],
    relatedProjectCategories: ["New Roofs"],
    faqs: [
      {
        question: "How do I know if I need a new roof or just repairs?",
        answer:
          "During a roof assessment we look at the overall condition of the slates or tiles, nail fixings, battens, and underlay. If the structure is sound and damage is isolated, we will advise a repair first.",
      },
      {
        question: "Can I keep the traditional look of my Victorian or Yorkshire stone property?",
        answer:
          "Yes. We work with natural slate, reclaimed-look profiles, and traditional lead detailing so replacements suit local Yorkshire stone and period architecture.",
      },
      {
        question: "Is scaffolding and rubbish removal included in quotations?",
        answer:
          "Yes, we specify access scaffolding, skip/waste disposal, and all materials clearly in our written quotation so there are no surprise extras.",
      },
      {
        question: "Do new roofs require Building Regulations notification?",
        answer:
          "Replacing more than a set proportion of a roof covering typically involves Building Regulations compliance (including thermal insulation checks where applicable); we explain any requirements during quotation.",
      },
    ],
    relatedSlugs: [
      "roof-repairs-leeds",
      "fascias-soffits-guttering-leeds",
      "chimney-repairs-leeds",
    ],
  },
  {
    slug: "flat-roofing-leeds",
    href: "/flat-roofing-leeds/",
    title: "Flat Roofing in Mirfield, Cleckheaton, Brighouse & Leeds",
    shortTitle: "Flat Roofing",
    navLabel: "Flat Roofing",
    navSummary: "EPDM, GRP fibreglass & torch-on flat roofs",
    whatsappContext: "flat-roofing",
    seoTitle: "Flat Roofing Mirfield, Liversedge, Brighouse & Leeds | EPDM & GRP",
    seoDescription:
      "Flat roof repairs and installations across Mirfield, Liversedge, Heckmondwike, Gomersal, Cleckheaton, Brighouse, and Leeds for extensions, garages, and dormers.",
    heroEyebrow: "Flat Roof Specialists",
    heroHeadline: "Flat Roofing Across Mirfield, Brighouse & Leeds",
    heroSubcopy:
      "Weather-tight flat roof installations and repairs for rear extensions, garages, dormers, porches, and bay roofs.",
    cardSummary:
      "Modern flat roofing repairs and replacements for extensions, garages, dormers, and porches using proven waterproof membranes.",
    heroImage: "/images/placeholders/flat-roof.jpg",
    heroImageAlt: "Modern residential extension flat roof installation in daylight",
    introHeading: "Long-lasting flat roofs without standing-water headaches",
    introParagraphs: [
      "Older mineral felt flat roofs often blister, crack at seams, or hold puddles after a decade of freeze-thaw cycles. Because flat roofs have minimal pitch, every joint, upstand, and drip edge must be detailed precisely to shed water cleanly.",
      "Whether repairing a localised tear on a dormer or stripping an ageing garage roof back to new decking and insulation, we guide you towards a system matched to your roof's size, foot traffic, and budget.",
    ],
    commonProblems: [
      {
        title: "Blistering, split, or shrinking felt",
        description:
          "UV exposure and age cause brittle mineral layers to crack along lap joints and perimeter trims.",
      },
      {
        title: "Ponding water & poor drainage falls",
        description:
          "Sagging timber decks allow standing water to sit against joints and outlets, accelerating leaks.",
      },
      {
        title: "Leaking dormer & bay window junctions",
        description:
          "Failed upstands where a flat roof meets main house brickwork or pitched roof slopes.",
      },
      {
        title: "Cold roof condensation & heat loss",
        description:
          "Uninsulated older extension roofs suffering internal ceiling mould or high heat loss.",
      },
    ],
    workHeading: "Repair, overlay, or full flat roof replacement",
    workParagraphs: [
      "Where water has soaked into chipboard or rotten OSB decking, overlaying is never a lasting fix—we strip the old covering, replace affected timber boards, improve falls where practical, and discuss warm-roof insulation upgrades if appropriate.",
      "All perimeter edges, abutment flashings, skylight upstands, and rainwater outlets are sealed cleanly so water drains directly into your guttering without back-tracking.",
    ],
    materialsHeading: "Flat roofing systems we install",
    materials: [
      {
        name: "EPDM Rubber Membrane",
        summary:
          "Single-piece synthetic rubber sheet with minimal seams, high flexibility in cold Yorkshire winters, and low maintenance.",
      },
      {
        name: "GRP Fibreglass",
        summary:
          "Seamless, rigid resin-and-mat finish ideal for complex roof shapes, balconies, and dormer tops.",
      },
      {
        name: "High-Performance Torch-On Felt",
        summary:
          "Multi-layer SBS modified bitumen membranes delivering proven toughness for garages and extensions.",
      },
      {
        name: "Warm-Deck Insulation Upgrades",
        summary:
          "Rigid PIR insulation boards fitted above the deck where upgrading an extension's thermal performance.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Send measurements or photos",
        description:
          "Let us know whether it is a garage, extension, dormer, or porch, plus any visible leak points.",
      },
      {
        step: "02",
        title: "Deck & fall inspection",
        description:
          "We check the condition of the existing covering, upstands, drainage outlets, and timber deck.",
      },
      {
        step: "03",
        title: "System recommendation & quote",
        description:
          "Clear comparison of suitable systems with a written quotation covering edge trims and flashing.",
      },
      {
        step: "04",
        title: "Weatherproof installation",
        description:
          "Completed cleanly in dry conditions with neat perimeter detailing and full waste clearance.",
      },
    ],
    relatedProjectCategories: ["Flat Roofing"],
    faqs: [
      {
        question: "Which is better for a house extension: EPDM, GRP fibreglass, or felt?",
        answer:
          "Each performs well when installed properly on sound decking. EPDM works brilliantly for simple rectangular extensions with minimal joints, GRP excels around complex skylights or foot-traffic areas, and multi-layer felt remains a tough all-rounder. We recommend the best match after seeing your roof.",
      },
      {
        question: "Can a small flat roof leak be repaired rather than replaced?",
        answer:
          "If the surrounding membrane and timber deck remain dry and sound, a targeted patch or flashing repair may be possible. If water has saturated the deck underneath, replacement is safer long term.",
      },
      {
        question: "Do you replace rotten flat roof boards as well?",
        answer:
          "Yes. When stripping an old flat roof, we inspect the structural deck and replace any damp or weakened boards before laying the new membrane.",
      },
    ],
    relatedSlugs: [
      "roof-repairs-leeds",
      "fascias-soffits-guttering-leeds",
      "emergency-roof-repairs-leeds",
    ],
  },
  {
    slug: "emergency-roof-repairs-leeds",
    href: "/emergency-roof-repairs-leeds/",
    title: "Emergency Roof Repairs in Mirfield, Brighouse, Cleckheaton & Leeds",
    shortTitle: "Emergency Repairs",
    navLabel: "Emergency Roof Repairs",
    navSummary: "Urgent leak containment & storm weatherproofing",
    whatsappContext: "emergency-roof-repairs",
    seoTitle: "Emergency Roof Repairs Mirfield, Heckmondwike, Brighouse & Leeds",
    seoDescription:
      "Prompt emergency roof repair support across Mirfield, Liversedge, Heckmondwike, Gomersal, Cleckheaton, Brighouse, and Leeds for sudden leaks and storm damage.",
    heroEyebrow: "Urgent Roofing Support",
    heroHeadline: "Emergency Roof Repairs & Storm Support",
    heroSubcopy:
      "Practical, prompt help to make your roof weather-tight when high winds, heavy rain, or sudden leaks put your property at risk.",
    cardSummary:
      "Urgent make-safe work, temporary weatherproofing, and permanent follow-on repairs for active leaks and storm damage.",
    heroImage: "/images/placeholders/emergency-roof.jpg",
    heroImageAlt: "Wet Yorkshire residential slate roof and ridge after rainfall",
    introHeading: "Calm, practical help when your roof starts leaking",
    introParagraphs: [
      "Discovering water dripping through a ceiling or seeing ridge tiles displaced after a storm is stressful. Our priority during urgent enquiries is giving honest advice quickly, assessing whether safe temporary weatherproofing or an immediate repair is needed, and preventing further internal damage.",
      "Please note we respond during operating hours and prioritise urgent water-ingress cases based on safety and weather conditions—we do not make unverified 24/7 response promises.",
    ],
    commonProblems: [
      {
        title: "Active ceiling leaks during heavy rain",
        description:
          "Sudden water ingress around chimneys, valleys, loft hatches, or bay roofs.",
      },
      {
        title: "Wind-lifted slates, tiles, or ridge caps",
        description:
          "Loose or missing coverings creating both an immediate water-entry gap and a safety hazard below.",
      },
      {
        title: "Torn lead flashing or flat roof punctures",
        description:
          "Storm-lifted lead aprons or branch impact tearing through flat roof membranes.",
      },
      {
        title: "Overflowing or collapsed gutter sections",
        description:
          "Sudden rainwater backup spilling against external brickwork and eaves.",
      },
    ],
    workHeading: "Immediate make-safe & permanent repair approach",
    workParagraphs: [
      "If severe wind or rain prevents permanent mortar or membrane bonding on the spot, our first priority is making the area weather-tight and safe—securing loose tiles, fitting heavy-duty breathable tarping or temporary flashings, and protecting exposed timber.",
      "Once conditions are safe, we provide a clear written quotation for any permanent follow-up repair needed, plus photos of the damage if helpful for your own records.",
    ],
    materialsHeading: "What to do right now while waiting for assessment",
    materials: [
      {
        name: "1. Stay off the roof",
        summary:
          "Wet slates and tiles are dangerously slippery; please never climb ladders during wind or rain.",
      },
      {
        name: "2. Protect rooms inside",
        summary:
          "Move furniture, place buckets underneath drips, and switch off ceiling lighting circuits if water reaches electrics.",
      },
      {
        name: "3. Take ground-level photos",
        summary:
          "If safe to do so from the pavement or garden, snap 2–3 clear photos and send them via WhatsApp with your postcode.",
      },
      {
        name: "4. Contact us directly",
        summary:
          "Call or message on WhatsApp so we can advise promptly on availability and next steps.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Call or WhatsApp urgently",
        description:
          "Describe where water is entering or what was displaced, plus your local postcode.",
      },
      {
        step: "02",
        title: "Rapid triage & guidance",
        description:
          "We confirm availability honestly and review any ground-level photos you can share.",
      },
      {
        step: "03",
        title: "Make-safe or immediate fix",
        description:
          "If safe weather permits, we complete the repair immediately or fit secure temporary weatherproofing.",
      },
      {
        step: "04",
        title: "Permanent resolution",
        description:
          "Follow-up permanent repair quoted clearly in writing once conditions allow.",
      },
    ],
    relatedProjectCategories: ["Roof Repairs"],
    faqs: [
      {
        question: "Should I call or use WhatsApp for an urgent roof leak?",
        answer:
          "Calling is fastest for urgent issues; sending ground-level photos on WhatsApp alongside your postcode also helps us assess what materials or access may be needed.",
      },
      {
        question: "Do you carry out work during high winds?",
        answer:
          "Roof access in gale-force gusts is unsafe under UK height-safety standards. Where full work must wait for wind to drop, we advise on internal containment and attend as soon as safe access is possible.",
      },
      {
        question: "Can you provide photos of the roof fault?",
        answer:
          "Yes. Showing clear before-and-after photos lets you see exactly what failed and how it was resolved.",
      },
    ],
    relatedSlugs: [
      "roof-repairs-leeds",
      "chimney-repairs-leeds",
      "flat-roofing-leeds",
    ],
  },
  {
    slug: "fascias-soffits-guttering-leeds",
    href: "/fascias-soffits-guttering-leeds/",
    title: "Fascias, Soffits & Guttering Across Mirfield, Cleckheaton, Brighouse & Leeds",
    shortTitle: "Fascias & Guttering",
    navLabel: "Fascias, Soffits & Guttering",
    navSummary: "Roofline replacement, eaves protection & drainage",
    whatsappContext: "fascias-soffits-guttering",
    seoTitle: "Fascias, Soffits & Guttering Mirfield, Liversedge, Brighouse & Leeds",
    seoDescription:
      "Installation, replacement, and repair of fascias, soffits, bargeboards, and rainwater guttering across Mirfield, Liversedge, Heckmondwike, Gomersal, Cleckheaton, Brighouse, and Leeds.",
    heroEyebrow: "Roofline & Rainwater Care",
    heroHeadline: "Fascias, Soffits & Guttering Across West Yorkshire",
    heroSubcopy:
      "Neat, durable roofline and guttering work that channels rainwater away cleanly and protects roof eaves from rot and damp.",
    cardSummary:
      "Full roofline replacements and guttering repairs to prevent overflowing eaves, damp walls, and decaying timber fascia boards.",
    heroImage: "/images/placeholders/roofline-guttering.jpg",
    heroImageAlt:
      "Black half-round guttering, fascia boards, and ventilated soffits on a brick home",
    introHeading: "Protecting eaves, rafters, and external masonry",
    introParagraphs: [
      "Fascias, soffits, and gutters work harder than most homeowners realise—carrying thousands of litres of Yorkshire rainfall away from brickwork every year while ventilating the roof void.",
      "When timber fascias rot behind gutters or brackets sag, water runs down exterior walls, causing penetrating damp and perished eaves felt. We repair leaking joints and failing downpipes, as well as fitting full replacement uPVC roofline systems.",
    ],
    commonProblems: [
      {
        title: "Overflowing or sagging gutters",
        description:
          "Broken brackets, incorrect gutter falls, or perished rubber seals dripping onto paths and walls.",
      },
      {
        title: "Rotting timber fascia & bargeboards",
        description:
          "Peeling paint and soft timber eaves that no longer hold gutter brackets securely.",
      },
      {
        title: "Perished eaves felt ('felt rot')",
        description:
          "Old sarking felt hanging into gutters or crumbling behind the fascia, directing rainwater back behind the board.",
      },
      {
        title: "Blocked loft eaves ventilation",
        description:
          "Poor airflow at the soffit edge contributing to loft condensation during winter months.",
      },
    ],
    workHeading: "Full replacement vs over-cladding—our honest standard",
    workParagraphs: [
      "Covering rotten wood with thin capping boards simply traps decay underneath. For full roofline replacements, we strip failing timber boards, inspect rafter ends, install solid full-replacement fascia boards, fit continuous over-fascia ventilation and rigid eaves felt support trays, and align new gutters to fall accurately toward downpipes.",
      "For smaller faults—such as a dropped gutter run, leaking union joint, or damaged downpipe—we carry out straightforward targeted repairs.",
    ],
    materialsHeading: "Roofline & rainwater options",
    materials: [
      {
        name: "Full-Replacement uPVC Fascias & Soffits",
        summary:
          "Low-maintenance 16mm–18mm boards in white, black, or anthracite grey fixed directly to sound rafter feet.",
      },
      {
        name: "Half-Round, Square & Deep-Flow Guttering",
        summary:
          "Capacity-matched rainwater profiles suited to steep slate roofs and modern extensions.",
      },
      {
        name: "Eaves Support Trays & Bird Combs",
        summary:
          "Rigid plastic eaves trays preventing water ponding behind gutters, paired with eaves guards to stop nesting.",
      },
      {
        name: "Cast-Iron Effect Systems",
        summary:
          "Heritage-style rainwater profiles for period and stone properties where traditional aesthetics matter.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Tell us what is happening",
        description:
          "Let us know whether you need a targeted gutter repair or full fascia and soffit replacement.",
      },
      {
        step: "02",
        title: "Eaves & fall check",
        description:
          "We inspect board soundness, rafter feet, eaves felt condition, and existing downpipe positions.",
      },
      {
        step: "03",
        title: "Clear written quote",
        description:
          "Full breakdown specifying board thickness, eaves trays, ventilation, and access arrangements.",
      },
      {
        step: "04",
        title: "Aligned installation",
        description:
          "Water-tested gutters, neat corner mitres, and complete removal of old timber and plastic waste.",
      },
    ],
    relatedProjectCategories: ["Fascias & Guttering"],
    faqs: [
      {
        question: "Do you over-clad old wooden fascias or replace them completely?",
        answer:
          "For full replacements we remove old decayed timber so we can check rafter ends and fit rigid eaves felt support trays properly, rather than trapping damp wood behind thin capping.",
      },
      {
        question: "Can you fix one leaking gutter corner without replacing everything?",
        answer:
          "Yes. If your existing gutters and fascias are generally sound, replacing a perished seal, bracket, or section is quick and cost-effective.",
      },
      {
        question: "Why does water drip behind my gutter during heavy rain?",
        answer:
          "This is often caused by perished roof felt at the eaves or gutters set too low below the tile overhang. Fitting rigid eaves support trays solves this cleanly.",
      },
    ],
    relatedSlugs: [
      "roof-repairs-leeds",
      "new-roofs-leeds",
      "flat-roofing-leeds",
    ],
  },
  {
    slug: "chimney-repairs-leeds",
    href: "/chimney-repairs-leeds/",
    title: "Chimney Repairs & Lead Flashing in Mirfield, Cleckheaton, Brighouse & Leeds",
    shortTitle: "Chimney Repairs",
    navLabel: "Chimney Repairs",
    navSummary: "Lead flashing, flaunching, pointing & stack care",
    whatsappContext: "chimney-repairs",
    seoTitle: "Chimney Repairs Mirfield, Heckmondwike, Brighouse & Leeds | Leadwork",
    seoDescription:
      "Specialist chimney repairs across Mirfield, Liversedge, Heckmondwike, Gomersal, Cleckheaton, Brighouse, and Leeds including lead flashing, pointing, and flaunching.",
    heroEyebrow: "Chimney & Leadwork Care",
    heroHeadline: "Chimney Repairs & Lead Flashing",
    heroSubcopy:
      "Weatherproofing chimney stacks, lead flashings, pots, and surrounding roof junctions on terraced, semi-detached, and Yorkshire stone homes.",
    cardSummary:
      "Stepped lead flashing repairs, chimney pot flaunching, mortar repointing, and surrounding tile/slate weatherproofing.",
    heroImage: "/images/placeholders/craft-leadwork-slate.jpg",
    heroImageAlt:
      "Yorkshire stone chimney stack with stepped lead flashing and natural slate",
    introHeading: "Stopping dampness around chimney breasts and stacks",
    introParagraphs: [
      "Chimney stacks sit at the highest, most exposed point of your roof, taking the full brunt of frost, rain, and wind. Damp patches on upstairs chimney breasts or staining around loft chimneys are among the most common issues on older Yorkshire housing.",
      "In many cases the roof tiles themselves are fine—the culprit is cracked chimney pot flaunching, eroded mortar joints, or split lead flashing and back gutters behind the stack.",
    ],
    commonProblems: [
      {
        title: "Split or lifted lead flashing & back gutters",
        description:
          "Water running behind the chimney stack where aprons, stepped cover flashings, or lead trays have split.",
      },
      {
        title: "Cracked chimney pot flaunching",
        description:
          "Broken cement mortar at the top of the stack letting rainwater soak straight down into the masonry core.",
      },
      {
        title: "Eroded brickwork & stone mortar joints",
        description:
          "Frost-damaged pointing allowing moisture penetration and loose masonry near the roof line.",
      },
      {
        title: "Disused flues causing internal dampness",
        description:
          "Open chimney pots collecting rainwater; solved with correctly ventilated rain cowls or capped pots.",
      },
    ],
    workHeading: "Proper leadwork & chimney maintenance details",
    workParagraphs: [
      "Durable chimney weatherproofing depends on dressing milled lead correctly—using separate stepped cover flashings and hidden soakers rather than relying on smeared bitumen paint or silicone sealant, which quickly fail in UV light.",
      "Where chimney stacks need repointing, re-flaunching, ventilated cowls, or safe chimney removal below the roofline, we also repair any surrounding slates or tiles disturbed at the junction.",
    ],
    materialsHeading: "Chimney repair specifications",
    materials: [
      {
        name: "Code 4 & Code 5 Lead Flashings & Soakers",
        summary:
          "Chased neatly into brick or stone mortar joints, wedged securely, and sealed with quality lead sealant.",
      },
      {
        name: "Lead Back Gutters & Aprons",
        summary:
          "Bespoke-folded drainage channels behind the high side of chimney stacks where heavy water flow collects.",
      },
      {
        name: "Stack Repointing & Pot Flaunching",
        summary:
          "Weather-resistant mortar repairs to loose stone/brick courses and re-bedding of chimney pots.",
      },
      {
        name: "Ventilated Rain Caps & Cowls",
        summary:
          "Allowing redundant flues to breathe while keeping out rain, nesting birds, and debris.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Describe the damp or issue",
        description:
          "Tell us where staining appears inside or share a clear exterior photo of your chimney stack.",
      },
      {
        step: "02",
        title: "Stack & flashing check",
        description:
          "We examine the leadwork, back gutter, pointing, and flaunching around the stack.",
      },
      {
        step: "03",
        title: "Honest scope & quotation",
        description:
          "Clear written pricing detailing safe access requirements and exact repairs needed.",
      },
      {
        step: "04",
        title: "Weatherproof completion",
        description:
          "Neatly dressed leadwork and mortar repairs leaving surrounding slates and gutters clean.",
      },
    ],
    relatedProjectCategories: ["Chimney & Leadwork", "Roof Repairs"],
    faqs: [
      {
        question: "Why is silicone sealant not a permanent fix for chimney flashing?",
        answer:
          "Lead and masonry expand and contract at different rates with temperature changes. Sealant alone soon pulls away; properly chased and wedged stepped lead flashing with soakers provides a lasting mechanical seal.",
      },
      {
        question: "Can unused chimney pots cause damp indoors?",
        answer:
          "Yes. Open pots let rain fall directly inside the flue, while sealing a flue completely without ventilation traps condensation. Fitting ventilated rain cowls solves both issues.",
      },
      {
        question: "Do you handle surrounding roof tiles if a chimney needs work?",
        answer:
          "Yes. Chimney junctions and surrounding slate or tile laps are checked and made good together as part of the repair.",
      },
    ],
    relatedSlugs: [
      "roof-repairs-leeds",
      "new-roofs-leeds",
      "emergency-roof-repairs-leeds",
    ],
  },
];

export function getServiceBySlug(slug: string): RoofingService | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
