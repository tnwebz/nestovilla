export const NESTOVILLA_ORIGIN = "12.260393142700195,79.96868896484375";

export interface AttractionItem {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  address: string;
  destination: string;
  image: string;
  alt: string;
  featured: boolean;
}

/**
 * Generates a Google Maps Directions URL with Nestovilla's fixed coordinates
 * as the origin and driving as the travel mode.
 */
export function buildDirectionsUrl(destination: string): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${NESTOVILLA_ORIGIN}&destination=${encodeURIComponent(
    destination
  )}&travelmode=driving`;
}

export const NEARBY_ATTRACTIONS: AttractionItem[] = [
  {
    id: "alamparai-fort",
    number: "01",
    name: "Alamparai Fort",
    category: "Heritage · Photography",
    description:
      "Discover historic coastal fort ruins surrounded by peaceful backwaters and the Bay of Bengal.",
    address: "Edaikazhinadu, Kottaikkadu, Tamil Nadu 603304, India.",
    destination: "Alamparai Fort,Kottaikkadu,Tamil Nadu",
    image: "/images/attractions/alamparai-fort.jpg",
    alt: "Historic brick and stone arches of Alamparai Fort overlooking coastal backwaters",
    featured: true,
  },
  {
    id: "mudaliarkuppam-boathouse",
    number: "02",
    name: "Mudaliarkuppam Boat House",
    category: "Boating · Adventure",
    description:
      "Explore scenic backwaters, boating experiences and a refreshing coastal getaway.",
    address: "East Coast Rd, Mudaliyarkuppam, Tamil Nadu 603302, India.",
    destination: "Raindrop Boat House,Mudaliyarkuppam,Tamil Nadu",
    image: "/images/attractions/mudaliarkuppam-boathouse.jpg",
    alt: "Thatched wooden boat jetty and palm-lined backwaters at Mudaliarkuppam Boat House",
    featured: true,
  },
  {
    id: "kadapakkam-beach",
    number: "03",
    name: "Kadapakkam Beach",
    category: "Beach · Coastal scenery",
    description:
      "Unwind along a quiet coastline and experience the charm of local coastal life.",
    address: "72C8+P6M, Kadappakkam, Edaikazhinadu, Tamil Nadu 603304, India.",
    destination: "72C8+P6M,Kadappakkam,Tamil Nadu",
    image: "/images/attractions/kadapakkam-beach.jpg",
    alt: "Quiet golden sunrise shoreline at Kadapakkam Beach",
    featured: true,
  },
  {
    id: "kadapakkam-lighthouse",
    number: "04",
    name: "Kadapakkam Lighthouse",
    category: "Landmark · Photography",
    description:
      "Discover a striking coastal lighthouse and scenic surroundings near Alamparai Fort.",
    address: "Kadapakkam Lighthouse, Kadappakkam, Cheyyur, Tamil Nadu 603304, India.",
    destination: "Kadapakkam Lighthouse,Cheyyur,Tamil Nadu",
    image: "/images/attractions/kadapakkam-lighthouse.jpg",
    alt: "Red-and-white coastal Kadapakkam Lighthouse rising above tropical palms",
    featured: true,
  },
  {
    id: "marakkanam-beach",
    number: "05",
    name: "Marakkanam Beach",
    category: "Nature · Sunrise",
    description:
      "Escape to a peaceful stretch of coastline and enjoy beautiful seaside moments.",
    address: "6X8M+876, Kaipenikuppam, Tamil Nadu 604303, India.",
    destination: "6X8M+876,Kaipenikuppam,Tamil Nadu",
    image: "/images/attractions/marakkanam-beach.jpg",
    alt: "Peaceful surf and coastal rocks along Marakkanam Beach",
    featured: true,
  },
  {
    id: "alamparai-backwaters",
    number: "06",
    name: "Alamparai Backwaters",
    category: "Nature · Backwater views",
    description:
      "Experience tranquil lagoon waters, coastal landscapes and peaceful natural surroundings.",
    address: "7286+2MQ, Alamparai, Kottaikkadu, Tamil Nadu 603304, India.",
    destination: "7286+2MQ,Kottaikkadu,Tamil Nadu",
    image: "/images/attractions/alamparai-backwaters.jpg",
    alt: "Tranquil palm-fringed lagoon waters at Alamparai Backwaters",
    featured: false,
  },
  {
    id: "kadapakkam-bridge",
    number: "07",
    name: "Kadapakkam Bridge",
    category: "Scenic viewpoint · Photography",
    description:
      "Enjoy scenic backwater views along the coastal approach towards Alamparai.",
    address: "72F6+7FH, Edaikazhinadu, Vembalur, Tamil Nadu 603304, India.",
    destination: "72F6+7FH,Vembalur,Tamil Nadu",
    image: "/images/attractions/kadapakkam-bridge.jpg",
    alt: "Scenic coastal bridge spanning calm backwaters at Kadapakkam",
    featured: false,
  },
  {
    id: "marakkanam-salt-fields",
    number: "08",
    name: "Marakkanam Salt Fields",
    category: "Local culture · Landscape photography",
    description:
      "Discover the distinctive landscapes of the region's traditional salt-producing fields from public access areas.",
    address: "6X79+Q8M, Marakkanam, Tamil Nadu 604303, India.",
    destination: "6X79+Q8M,Marakkanam,Tamil Nadu",
    image: "/images/attractions/marakkanam-salt-fields.jpg",
    alt: "Reflective geometric salt pans at Marakkanam Salt Fields",
    featured: false,
  },
  {
    id: "bhoomeeshwarar-temple",
    number: "09",
    name: "Bhoomeeshwarar Temple",
    category: "Spiritual tourism · Heritage",
    description:
      "Explore a historic Shiva temple reflecting the region's rich architectural and cultural heritage.",
    address: "5XX3+F7Q, SH 134, Marakkanam, Tamil Nadu 604303, India.",
    destination: "5XX3+F7Q,Marakkanam,Tamil Nadu",
    image: "/images/attractions/bhoomeeshwarar-temple.jpg",
    alt: "Historic Dravidian stone gopuram of Bhoomeeshwarar Temple in Marakkanam",
    featured: false,
  },
];
