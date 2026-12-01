// Business facts verified against https://www.hracardiology.com/ (contact page + footer), Nov 2026.
export const site = {
  name: "Heart Rhythm Associates",
  url: "https://www.hracardiology.com",
  phone: "252-317-3030",
  phoneHref: "tel:+12523173030",
  email: "HRA_Afib@alignedcardio.com",
  address: {
    street: "2340 Hemby Lane, Suite 100",
    city: "Greenville",
    region: "NC",
    postal: "27834",
  },
  founded: "2000-12-05",
  facebook: "https://www.facebook.com/profile.php?id=61583226819072",
  // Google Maps share link used on the current site
  mapsShort: "https://maps.app.goo.gl/gnitV2odLZgJwdDQA",
} as const;

export const addressLine = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}`;
const q = encodeURIComponent(addressLine);
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${q}&output=embed`;

export const mainNav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
] as const;
