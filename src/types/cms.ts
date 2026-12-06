export interface PhoneLead {
  id: string;
  phone: string;
  createdAt: string;
  unread: boolean;
}

export interface VillaViewItem {
  id: string;
  title: string;
  image: string;
  credit: string;
  meta: string[];
  accent: string;
}

export interface SpaceCategoryItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  coverImage: string;
}

export interface GalleryPhotoItem {
  id: string;
  category: string;
  title: string;
  caption: string;
  src: string;
}

export interface CmsReviewItem {
  id: string;
  name: string;
  initials: string;
  source: string;
  body: string;
  featuredPhoto?: string;
  hasHeart?: boolean;
}

export interface CmsAttractionItem {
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

export interface SiteContent {
  about: {
    label: string;
    heading: string;
    paragraph: string;
    ctaText: string;
    noteText: string;
    stampText: string;
    leftPhoto: string;
    rightPhoto: string;
  };
  villaViews: VillaViewItem[];
  discoverSpaces: {
    label: string;
    heading: string;
    subtitle: string;
    categories: SpaceCategoryItem[];
  };
  galleryPhotos: GalleryPhotoItem[];
  location: {
    label: string;
    heading: string;
    subtitle: string;
    addressLabel: string;
    addressText: string;
    noteText: string;
    mapsQuery: string;
  };
  reviews: {
    label: string;
    heading: string;
    subtitle: string;
    googleRating: string;
    googleCount: string;
    stat1Value: string;
    stat1Label: string;
    stat2Value: string;
    stat2Label: string;
    stat3Value: string;
    stat3Label: string;
    ctaText: string;
    ctaUrl: string;
    items: CmsReviewItem[];
  };
  chatWithUs: {
    label: string;
    heading: string;
    subtitle: string;
    whatsappText: string;
    whatsappNumber: string;
    callText: string;
    phoneNumber: string;
  };
  nearbyAttractions: {
    label: string;
    heading: string;
    subtitle: string;
    items: CmsAttractionItem[];
  };
  contact: {
    label: string;
    heading: string;
    subtitle: string;
    phoneDisplay: string;
    phoneHref: string;
    secondaryPhoneDisplay?: string;
    secondaryPhoneHref?: string;
    emailDisplay: string;
    emailHref: string;
    addressDisplay: string;
    formHeading: string;
  };
  footer: {
    brandName: string;
    brandTagline: string;
    description: string;
    locationLine: string;
    phoneDisplay: string;
    phoneHref: string;
    emailDisplay: string;
    emailHref: string;
    whatsappUrl: string;
    instagramUrl: string;
    facebookUrl: string;
    copyright: string;
  };
}
