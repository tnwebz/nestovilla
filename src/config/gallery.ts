export type SpaceCategory = "interior" | "exterior" | "overall";

export interface GalleryPhoto {
  id: string;
  category: SpaceCategory;
  title: string;
  caption: string;
  src: string;
}

const RESORT_IMG = (num: number) =>
  `/images/drive-download-20261204T090424Z-1-001/resort-img (${num}).JPG`;

/**
 * Nestovilla ECR — Categorized Villa Gallery Manifest
 * Visually analyzed & categorized from the 92 real resort photographs.
 */
export const GALLERY_PHOTOS: Record<SpaceCategory, GalleryPhoto[]> = {
  interior: [
    {
      id: "int-61",
      category: "interior",
      title: "The Sanctuary Master Suite",
      caption: "Warm teak flooring, organic linens, and soft coastal daylight.",
      src: RESORT_IMG(61),
    },
    {
      id: "int-52",
      category: "interior",
      title: "Coastal Dining Pavilion",
      caption: "Timber slat ceiling with warm globe pendant chandelier.",
      src: RESORT_IMG(52),
    },
    {
      id: "int-53",
      category: "interior",
      title: "Live-Edge Stone Dining Table",
      caption: "Bespoke granite dining table set with botanical place mats.",
      src: RESORT_IMG(53),
    },
    {
      id: "int-68",
      category: "interior",
      title: "Minimalist Suite & Bench",
      caption: "Handcrafted live-edge timber bench and sculpted wooden bedstead.",
      src: RESORT_IMG(68),
    },
    {
      id: "int-72",
      category: "interior",
      title: "Emerald Spa Bathroom",
      caption: "Deep soaking tub overlooking tropical palm foliage.",
      src: RESORT_IMG(72),
    },
    {
      id: "int-73",
      category: "interior",
      title: "Tree-of-Life Alcove",
      caption: "Brick-framed botanical relief, copper fan, and stone vessel basin.",
      src: RESORT_IMG(73),
    },
    {
      id: "int-41",
      category: "interior",
      title: "Warm Globe Chandelier",
      caption: "Golden-hour lighting beneath slatted teak ceilings.",
      src: RESORT_IMG(41),
    },
    {
      id: "int-75",
      category: "interior",
      title: "Handcrafted Teak Bedframe",
      caption: "Sculpted ball-leg timber bedstead in warm walnut tones.",
      src: RESORT_IMG(75),
    },
    {
      id: "int-78",
      category: "interior",
      title: "Organic Mirror Corner",
      caption: "Custom freeform timber mirror beside sunlit sheer drapes.",
      src: RESORT_IMG(78),
    },
    {
      id: "int-83",
      category: "interior",
      title: "Sanctuary Window Seat",
      caption: "Quiet meditation alcove looking out to the illuminated Buddha.",
      src: RESORT_IMG(83),
    },
    {
      id: "int-85",
      category: "interior",
      title: "Curated Botanical Wall Art",
      caption: "Earthy terracotta and olive gallery frames.",
      src: RESORT_IMG(85),
    },
    {
      id: "int-92",
      category: "interior",
      title: "Illuminated Nestovilla Emblem",
      caption: "Backlit Nestovilla crest inside the villa.",
      src: RESORT_IMG(92),
    },
  ],
  exterior: [
    {
      id: "ext-1",
      category: "exterior",
      title: "Cascading Stone Waterfall",
      caption: "Natural rock water feature framed by tropical palms and warm uplights.",
      src: RESORT_IMG(1),
    },
    {
      id: "ext-10",
      category: "exterior",
      title: "Reflective Koi Pond & Terrace",
      caption: "Tranquil stone-lined water garden beside the villa lawn.",
      src: RESORT_IMG(10),
    },
    {
      id: "ext-23",
      category: "exterior",
      title: "Shaded Veranda & Stone Columns",
      caption: "Covered outdoor sit-out with carved stone pillars.",
      src: RESORT_IMG(23),
    },
    {
      id: "ext-11",
      category: "exterior",
      title: "Carved Teak Entrance",
      caption: "Natural stone cladding, warm lanterns, and traditional kolam welcome.",
      src: RESORT_IMG(11),
    },
    {
      id: "ext-50",
      category: "exterior",
      title: "Evening Garden Buddha",
      caption: "Serene amber-lit garden sanctuary at dusk.",
      src: RESORT_IMG(50),
    },
    {
      id: "ext-33",
      category: "exterior",
      title: "Breezy Porch Lounge",
      caption: "Morning coffee corner overlooking the lush front lawn.",
      src: RESORT_IMG(33),
    },
    {
      id: "ext-12",
      category: "exterior",
      title: "Lantern-Lit Doorway",
      caption: "Warm brass wall sconces flanking the handcrafted teak door.",
      src: RESORT_IMG(12),
    },
    {
      id: "ext-4",
      category: "exterior",
      title: "Tropical Garden Aviary",
      caption: "Walk-in garden aviary nestled beneath tall coastal palms.",
      src: RESORT_IMG(4),
    },
    {
      id: "ext-45",
      category: "exterior",
      title: "Aviary Lovebirds",
      caption: "Playful resident birds bringing life to the garden.",
      src: RESORT_IMG(45),
    },
    {
      id: "ext-80",
      category: "exterior",
      title: "Carved Elephant Sculpture",
      caption: "Hand-carved stone sculpture resting on the manicured lawn.",
      src: RESORT_IMG(80),
    },
    {
      id: "ext-47",
      category: "exterior",
      title: "Garden Welcome Keeper",
      caption: "Charming welcome sculpture tucked among tropical foliage.",
      src: RESORT_IMG(47),
    },
    {
      id: "ext-79",
      category: "exterior",
      title: "Morning Birdsong",
      caption: "Two budgies perched in the sunlit garden aviary.",
      src: RESORT_IMG(79),
    },
  ],
  overall: [
    {
      id: "ovr-35",
      category: "overall",
      title: "Nestovilla Full Elevation",
      caption: "Two-storey coastal sanctuary framed by manicured lawns and palms.",
      src: RESORT_IMG(35),
    },
    {
      id: "ovr-28",
      category: "overall",
      title: "Garden Walkway & Villa Facade",
      caption: "Stepping-stone path leading to the stone-clad veranda.",
      src: RESORT_IMG(28),
    },
    {
      id: "ovr-9",
      category: "overall",
      title: "Brick Entrance & Villa Crest",
      caption: "Warm terracotta brick wall featuring the Nestovilla emblem.",
      src: RESORT_IMG(9),
    },
    {
      id: "ovr-13",
      category: "overall",
      title: "Timber Gate & Kolam Welcome",
      caption: "Private gated entry on East Coast Road, Chennai.",
      src: RESORT_IMG(13),
    },
    {
      id: "ovr-26",
      category: "overall",
      title: "Courtyard Wing & Mango Tree",
      caption: "Sunlit guest wing shaded by mature coastal trees.",
      src: RESORT_IMG(26),
    },
    {
      id: "ovr-34",
      category: "overall",
      title: "Complete Estate & Lawn",
      caption: "Spacious private grounds crafted for intimate family retreats.",
      src: RESORT_IMG(34),
    },
    {
      id: "ovr-14",
      category: "overall",
      title: "Stone-Carved Nestovilla Crest",
      caption: "Signature Nestovilla emblem set into exposed brickwork.",
      src: RESORT_IMG(14),
    },
    {
      id: "ovr-40",
      category: "overall",
      title: "Wide Architectural View",
      caption: "Seamless blend of modern coastal architecture and tropical greenery.",
      src: RESORT_IMG(40),
    },
    {
      id: "ovr-25",
      category: "overall",
      title: "Shaded Private Carport",
      caption: "Covered parking inside the private villa compound.",
      src: RESORT_IMG(25),
    },
    {
      id: "ovr-32",
      category: "overall",
      title: "Driveway & Guest Pavilion",
      caption: "Quiet private driveway leading from the main timber gate.",
      src: RESORT_IMG(32),
    },
  ],
};

export const SPACE_CATEGORY_META: Record<
  SpaceCategory,
  { label: string; description: string }
> = {
  interior: {
    label: "Interior",
    description:
      "Serene bedrooms, hand-finished teak, and sunlit coastal living spaces.",
  },
  exterior: {
    label: "Exterior",
    description:
      "Cascading stone waterfall, shaded verandas, garden aviary, and lush lawns.",
  },
  overall: {
    label: "Overall",
    description:
      "The complete architectural sanctuary on East Coast Road, Chennai.",
  },
};
