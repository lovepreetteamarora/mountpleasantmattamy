import { CITY_PLAN, GO_STATION, ORCHARD_LINK, SITE } from "./site";

export const posts = [
  {
    slug: "mount-pleasant-west-prices-floor-plans-release",
    title: "Mount Pleasant West pricing, floor plans and release updates",
    category: "Release guide",
    description: "See what Mattamy has confirmed for Mount Pleasant West and what to ask for when prices, floor plans and lot details come out.",
    image: SITE.image,
    alt: SITE.imageAlt,
    intro: "Mattamy has announced WideLot® townhomes and detached homes for Mount Pleasant West in northwest Brampton. Its public project page still says coming soon. If you’ve seen a price or a drawing elsewhere, check the community name and release date before you use it to work out your budget.",
    sections: [
      {
        title: "What Mattamy has confirmed",
        paragraphs: ["The builder has announced the two home types and lists its future sales office at 10500 Mississauga Road. Check opening hours before you go. When you’re comparing lots, use their position on the site plan to judge the trip to school or the GO station."],
      },
      {
        title: "How to read the price list when it comes out",
        paragraphs: [
          "Starting prices, model dimensions, floor plans, deposit amounts and closing dates are still pending on Mattamy’s public project page. Once the list is available, ask which lot and exterior design the starting price applies to.",
          "For two homes you could actually buy, write down the quoted price for each lot and any extra charges for the features you want. Ask for the deposit dates in writing so you can see how much you’ll need at signing and how much is due before closing.",
        ],
      },
      {
        title: "Put the floor plan beside the lot drawing",
        paragraphs: [
          "Pick a room that matters to you and check its measurements. If two people work from home, see whether each desk can fit somewhere with enough room to close a door. If you need to park two cars, check the garage and driveway measurements for that lot.",
          "Ask which windows, doors and structural options are part of the exterior design you’re looking at. If the square footage includes any finished space downstairs, ask for the area above ground separately so you can compare similar layouts.",
        ],
      },
    ],
    sources: [{ label: "Mattamy Homes community page", url: SITE.source }],
  },
  {
    slug: "widelot-townhomes-vs-detached-homes-brampton",
    title: "WideLot® townhomes vs. detached homes in Mount Pleasant West",
    category: "Home buying",
    description: "A room-by-room checklist for comparing the WideLot® townhomes and detached homes Mattamy has announced for Mount Pleasant West.",
    image: SITE.image,
    alt: SITE.imageAlt,
    intro: "Mount Pleasant West is planned to have both WideLot® townhomes and detached homes. Compare the layout and lot on your shortlist once Mattamy releases the model drawings and purchase details.",
    sections: [
      { title: "Compare the width where it makes a difference", paragraphs: ["If you often have family or friends over, look at the clear dimensions of the kitchen and dining room after allowing space for chairs, counters and circulation. Compare the width of the family room, where its windows sit and how you would arrange furniture. Review the actual drawing and its options for each model."] },
      { title: "Check the lot and exterior conditions", paragraphs: ["A detached home has no shared side wall with an adjacent dwelling. For a townhome, ask which walls are shared and check both interior and end-unit configurations. For either type, confirm the driveway size, backyard depth and where grading or retaining walls affect usable outdoor space.", "Ask for the applicable ownership and maintenance documents. They can clarify shared access, easements, maintenance responsibilities and any fees for the home you choose."] },
      { title: "Compare the full release terms", paragraphs: ["Set the floor plans next to the quote for each lot. Compare the cost of upgrades you actually need, the timing of deposits and the closing window that works for your household. Request written confirmation of features and options for the specific home before relying on them."] },
    ],
    sources: [{ label: "Mattamy Homes community page", url: SITE.source }],
  },
  {
    slug: "mount-pleasant-go-northwest-brampton-neighbourhood",
    title: "A buyer’s guide to Mount Pleasant GO and northwest Brampton",
    category: "Neighbourhood",
    description: "Explore Mount Pleasant GO, Civic Square and Creditview-Sandalwood Park when deciding whether northwest Brampton suits your daily routine.",
    image: "/images/go-train.webp",
    alt: "A passenger looking out a train window",
    intro: "When you are considering Mount Pleasant West, visit the area around Mount Pleasant GO, then make a separate stop at Creditview-Sandalwood Park. The two trips give you a better sense of weekday travel and what the area is like on a day off.",
    sections: [
      { title: "Try the trip through Mount Pleasant GO", paragraphs: ["Mount Pleasant GO is on the Kitchener line. Use the GO Transit trip planner for the day and time you would normally travel. Check the station connection on both legs, especially if you plan to take local transit, cycle or park before getting on the train.", "Confirm the walking route once your chosen lot address is available. An early marketing pin or the sales office can give you a very different trip from an actual home."] },
      { title: "Visit Civic Square and Creditview-Sandalwood Park", paragraphs: ["Spend time around Civic Square and its library to see how the village centre works for everyday errands. Creditview-Sandalwood Park is another useful stop, particularly if outdoor recreation is a priority. Check the City of Brampton for current facility and programme information before your visit."] },
      { title: "Map the trips your household repeats", paragraphs: ["Plot your workplace, childcare, groceries and any regular activities. Test the routes at the times you would actually use them. If school access matters to you, verify attendance boundaries with the relevant board using the final home address."] },
    ],
    sources: [{ label: "GO Transit station information", url: GO_STATION }, { label: "City of Brampton Mount Pleasant Secondary Plan", url: CITY_PLAN }],
  },
  {
    slug: "mount-pleasant-west-vs-orchard-park-caledon",
    title: "Mount Pleasant West vs. Orchard Park by Caivan",
    category: "Community comparison",
    description: "Compare two northwest GTA new-home communities in Brampton and Caledon by builder, location, home types and buyer priorities.",
    image: "/images/brampton-recreation.webp",
    alt: "Cricket players walking across a grass field",
    intro: "If you are looking at new low-rise homes around northwest Brampton and south Caledon, you may be comparing Mattamy Homes’ Mount Pleasant West with Caivan’s Orchard Park. Start with the location and home types, then compare dated documents when the builders release them.",
    sections: [
      { title: "Mount Pleasant West in northwest Brampton", paragraphs: ["Mattamy has announced WideLot® townhomes and detached homes in Mount Pleasant West. For households that use GO Transit, the Mount Pleasant station is a useful point of reference. Check the local trip from your lot when street and lot details are available."] },
      { title: "Orchard Park in south Caledon", paragraphs: ["Orchard Park is a separate Caivan community near Mayfield Road and Chinguacousy Road. Consider how that location fits your existing trips in Brampton and Caledon. The community’s own buyer guide is a starting point for checking its announced home types and release status."] },
      { title: "Compare equivalent homes", paragraphs: ["When both releases have enough detail, line up comparable models by usable floor area, parking, outdoor space and total purchase terms. Check the release date on every price list. Consider how the timelines fit your current lease or home sale and how you would manage a closing change."] },
    ],
    sources: [{ label: "Mattamy Homes community page", url: SITE.source }, { label: "Caivan’s Orchard Park community page", url: "https://caivan.com/greater-toronto-area/caledon/orchard-park/" }, { label: "Orchard Park by Caivan buyer guide", url: ORCHARD_LINK }],
  },
];

export const postUrl = (slug: string) => `/blog/${slug}`;
