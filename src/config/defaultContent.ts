import type { SiteContent } from "@/types/cms";
import { GALLERY_PHOTOS } from "@/config/gallery";
import { NEARBY_ATTRACTIONS } from "@/config/attractions";

const RESORT_IMG = (num: number) =>
  `/images/drive-download-20261204T090424Z-1-001/resort-img (${num}).JPG`;

export const DEFAULT_SITE_CONTENT: SiteContent = {
  about: {
    label: "ABOUT US",
    heading: "Come, make\nyourself at home.",
    paragraph:
      "Nestovilla is a private luxury villa on ECR, Chennai, crafted for guests who seek privacy, comfort, and the true warmth of coastal living.",
    ctaText: "Discover our story",
    noteText: "Home away\nfrom home\non ECR ♡",
    stampText: "ECR · CHENNAI",
    leftPhoto: RESORT_IMG(28),
    rightPhoto: RESORT_IMG(23),
  },
  villaViews: [
    {
      id: "stone-waterfall",
      title: "Cascading\nWaterfall",
      image: RESORT_IMG(1),
      credit: "VIEWS OF NESTOVILLA · 01",
      meta: ["NATURAL STONE", "KOI GARDEN", "ECR CHENNAI"],
      accent: "#42452C",
    },
    {
      id: "shaded-veranda",
      title: "Coastal\nVeranda",
      image: RESORT_IMG(23),
      credit: "VIEWS OF NESTOVILLA · 02",
      meta: ["CARVED COLUMNS", "SEA BREEZE", "PRIVATE GROUNDS"],
      accent: "#858A53",
    },
    {
      id: "sanctuary-suite",
      title: "Sanctuary\nSuite",
      image: RESORT_IMG(61),
      credit: "VIEWS OF NESTOVILLA · 03",
      meta: ["TEAK & LINEN", "QUIET LUXURY", "MORNING LIGHT"],
      accent: "#A46B43",
    },
    {
      id: "dining-pavilion",
      title: "Timber\nDining",
      image: RESORT_IMG(52),
      credit: "VIEWS OF NESTOVILLA · 04",
      meta: ["LIVE-EDGE STONE", "WARM PENDANTS", "ECR COAST"],
      accent: "#352D25",
    },
    {
      id: "garden-buddha",
      title: "Evening\nSanctuary",
      image: RESORT_IMG(50),
      credit: "VIEWS OF NESTOVILLA · 05",
      meta: ["AMBER GLOW", "SERENE GARDEN", "EAST COAST ROAD"],
      accent: "#8C5835",
    },
    {
      id: "villa-elevation",
      title: "Nestovilla\nGrounds",
      image: RESORT_IMG(35),
      credit: "VIEWS OF NESTOVILLA · 06",
      meta: ["PRIVATE ESTATE", "MANICURED LAWN", "CHENNAI"],
      accent: "#5A5F3D",
    },
  ],
  discoverSpaces: {
    label: "EXPLORE NESTOVILLA",
    heading: "Discover the Spaces",
    subtitle:
      "Take a closer look at the villa, from its serene interiors to the inviting exteriors and the complete experience of Nestovilla.",
    categories: [
      {
        id: "cat-interior",
        slug: "interior",
        title: "Interior",
        description:
          "Serene bedrooms, hand-finished teak, and sunlit coastal living spaces.",
        coverImage: RESORT_IMG(61),
      },
      {
        id: "cat-exterior",
        slug: "exterior",
        title: "Exterior",
        description:
          "Cascading stone waterfall, shaded verandas, garden aviary, and lush lawns.",
        coverImage: RESORT_IMG(1),
      },
      {
        id: "cat-overall",
        slug: "overall",
        title: "Overall",
        description:
          "The complete architectural sanctuary on East Coast Road, Chennai.",
        coverImage: RESORT_IMG(35),
      },
    ],
  },
  galleryPhotos: [
    ...GALLERY_PHOTOS.interior,
    ...GALLERY_PHOTOS.exterior,
    ...GALLERY_PHOTOS.overall,
  ],
  location: {
    label: "LOCATION",
    heading: "Find Your Way to Nestovilla",
    subtitle:
      "School Rd, Karumbakkam, Edaikazhinadu, Tamil Nadu — your private coastal escape awaits.",
    addressLabel: "OUR ADDRESS",
    addressText: "School Rd, Karumbakkam,\nEdaikazhinadu, Tamil Nadu 603304",
    noteText: "A little escape near ECR ♡",
    mapsQuery: "12.260393142700195,79.96868896484375",
  },
  reviews: {
    label: "GUEST REVIEWS",
    heading: "What Our Guests Say",
    subtitle: "Real experiences from our guests and on Google.",
    googleRating: "4.8",
    googleCount: "(320+ Reviews)",
    stat1Value: "500+",
    stat1Label: "Happy Guests",
    stat2Value: "98%",
    stat2Label: "Recommend Us",
    stat3Value: "5★",
    stat3Label: "Guest Experience",
    ctaText: "Review Us",
    ctaUrl: "https://g.page/r/CdB2s_eGsEFiEBM/review",
    items: [
      {
        id: "rev-1",
        name: "Ananya R.",
        initials: "AR",
        source: "on Google",
        body: "A beautiful villa on ECR! Spacious, spotless and perfect for a relaxing getaway with family.",
      },
      {
        id: "rev-2",
        name: "Vikram K.",
        initials: "VK",
        source: "on Google",
        body: "The ambience, privacy and location are amazing. It truly feels like a home away from home.",
        featuredPhoto: RESORT_IMG(10),
        hasHeart: true,
      },
      {
        id: "rev-3",
        name: "Sowmya M.",
        initials: "SM",
        source: "on Google",
        body: "Loved the stay! Great service, peaceful surroundings and very well maintained.",
      },
      {
        id: "rev-4",
        name: "Rohan S.",
        initials: "RS",
        source: "on Google",
        body: "Waking up to the sea breeze and enjoying the stone waterfall courtyard was unforgettable.",
        featuredPhoto: RESORT_IMG(52),
        hasHeart: true,
      },
      {
        id: "rev-5",
        name: "Meera N.",
        initials: "MN",
        source: "on Google",
        body: "Warmest hospitality on East Coast Road. Every corner of the villa feels thoughtfully curated.",
      },
    ],
  },
  chatWithUs: {
    label: "DIRECT CONCIERGE",
    heading: "Chat With Us",
    subtitle:
      "Prefer an instant conversation? Reach our ECR villa host directly.",
    whatsappText: "Enquire Packages & Price",
    whatsappNumber: "917558815027",
    callText: "Call Us Now",
    phoneNumber: "+917558815027",
  },
  nearbyAttractions: {
    label: "EXPLORE THE NEIGHBOURHOOD",
    heading: "A little beyond our nest.",
    subtitle:
      "Discover peaceful beaches, historic landmarks, scenic backwaters and unforgettable experiences just beyond Nestovilla.",
    items: NEARBY_ATTRACTIONS,
  },
  contact: {
    label: "GET IN TOUCH",
    heading: "Let's Plan\nYour Stay!",
    subtitle:
      "Have a question, a special request or ready to book your getaway? We'd love to hear from you.",
    phoneDisplay: "+91 75588 15027",
    phoneHref: "tel:+917558815027",
    emailDisplay: "nestovilla.ecr@gmail.com",
    emailHref: "mailto:nestovilla.ecr@gmail.com",
    addressDisplay: "ECR, Chennai – 603104",
    formHeading: "Send us a Message",
  },
  footer: {
    brandName: "NESTOVILLA",
    brandTagline: "embrace our warmth",
    description:
      "A private villa retreat on ECR, Chennai, designed for slow living, warm hospitality and memorable coastal escapes.",
    locationLine:
      "ECR, Chennai, Tamil Nadu, India • Available for enquiries & reservations",
    phoneDisplay: "+91 75588 15027",
    phoneHref: "tel:+917558815027",
    emailDisplay: "nestovilla.ecr@gmail.com",
    emailHref: "mailto:nestovilla.ecr@gmail.com",
    whatsappUrl: "https://wa.me/917558815027",
    instagramUrl: "https://www.instagram.com/nestovilla_ecr/",
    facebookUrl: "https://www.facebook.com/profile.php?id=61597182902516",
    copyright: "© 2026 Nestovilla. All rights reserved.",
  },
};
