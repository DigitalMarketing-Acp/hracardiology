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
// Same Google Maps business-listing embed used on the current hracardiology.com contact page.
export const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3243.9783576469204!2d-77.4107705254832!3d35.60360043423663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89aee826db88d7a5%3A0x4b15a9d4de2bd92d!2sHeart%20Rhythm%20Associates!5e0!3m2!1sen!2sin!4v1758862447143!5m2!1sen!2sin";

export const mainNav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
] as const;
