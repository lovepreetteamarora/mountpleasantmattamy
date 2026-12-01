import type { Metadata } from "next";

export const SITE = {
  url: "https://mountpleasantmattamy.com",
  domain: "mountpleasantmattamy.com",
  slug: "mount-pleasant-west-mattamy",
  name: "Mount Pleasant West",
  builder: "Mattamy Homes",
  source: "https://mattamyhomes.com/ontario/gta/brampton/mount-pleasant-west",
  reviewed: "2026-12-01",
  image: "/images/mount-pleasant-neighbourhood.webp",
  imageAlt: "People walking through a neighbourhood park with homes in the background",
};

export const CONTACT = {
  team: "Team Arora",
  agent: "Parveen Arora",
  brokerage: "RE/MAX Optimum Realty, Brokerage",
  email: "parveen@teamarora.com",
  phone: "+14169108923",
  phoneLabel: "416-910-8923",
  url: "https://www.teamarora.com/",
};

export const GO_STATION = "https://www.gotransit.com/en/find-a-station-or-stop/mo/station-details";
export const CITY_PLAN = "https://www1.brampton.ca/EN/Business/planning-development/plans-and-policies/secondary%20plans/SPA51%20Mount%20Pleasant.pdf";
export const STORE_ADDRESS = "10500 Mississauga Road, Brampton, ON L7A 4A4";
export const STORE_MAP = "https://www.google.com/maps/search/?api=1&query=10500+Mississauga+Road+Brampton+Ontario";
export const ORCHARD_LINK = "https://orchardparkbycaivan.com/?utm_source=mountpleasantmattamy.com&utm_medium=referral&utm_campaign=orchard_park_comparison";

export const HOME_INTERESTS = ["WideLot® townhome", "Detached home", "Both home types", "Help me decide"];
export const REALTOR_RELATIONSHIPS = ["Yes", "No", "Prefer not to say"];
export const HEARD_ABOUT = ["Search engine", "Social media", "Friend or family", "REALTOR®", "Other"];
export const CONSENT_VERSION = "mount-pleasant-west-2026-12-01";

export const FAQ = [
  { q: "Who is building Mount Pleasant West?", a: "Mattamy Homes is building the community. The company started in Burlington, Ontario, where founder Peter Gilgan built its first home in 1978. Mattamy has announced WideLot® townhomes and detached homes for this Brampton project." },
  { q: "Has Mattamy released Mount Pleasant West pricing?", a: "The public project page still says coming soon. When prices come out, ask for the price of the specific lot and check whether there’s a lot premium or a charge for the exterior you want." },
  { q: "When will floor plans and closing dates be available?", a: "Mattamy’s public project page lists no date for those details. Once a release opens, ask for the drawing and closing window for the lot you’re considering. Both can vary within the same release." },
  { q: "Is Mount Pleasant West near a GO station?", a: "Mount Pleasant GO serves the area via the Kitchener line. Check GO Transit for the current schedules and plan your trip from your specific address once lot locations are available." },
  { q: "Where is the Mattamy store?", a: "Mattamy lists its coming-soon store at 10500 Mississauga Road, Brampton, Ontario, L7A 4A4. This is the sales office address. Check the builder’s hours before visiting." },
  { q: "How do I check which school serves a new home here?", a: "Use the actual lot address once the street and house number are available. Ask the school board to confirm the assigned school for that address and the year your child will start." },
  { q: "Who receives my registration?", a: "Team Arora at RE/MAX Optimum Realty, Brokerage handles enquiries submitted here. Registration requests information and does not reserve a home or lot." },
];

export function pageMetadata(title: string, description: string, path: string, image = SITE.image, type: "website" | "article" = "website"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type, title, description, url: path, locale: "en_CA",
      siteName: "Mount Pleasant West | Team Arora",
      images: [{ url: image }],
      ...(type === "article" ? { publishedTime: SITE.reviewed } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
