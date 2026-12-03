import { channels } from "./channels.js";

// Solution and channel pages. They use the same layout as About and Security
// (InformationPage) and keep the addresses the previous site had in Google.
export const solutionPages = {
  "/solutions/vacation-rentals": {
    label: "Vacation rentals",
    metaTitle: "Software for villas and homestays",
    title: "Villas and homestays, on one calendar.",
    description: "Bookings from Airbnb, Booking.com, Vrbo and MakeMyTrip land on one master calendar for each listing, with owner accounts and cleaning tasks alongside.",
    heading: "What changes for your listings",
    introduction: "Each villa or homestay keeps its own calendar, bookings, income and expenses. You see the whole portfolio on one screen.",
    cards: [
      ["calendar", "One calendar per listing", "Every connected booking site updates the same master calendar. If two bookings clash, the calendar flags it for you to review."],
      ["wallet", "Income and expenses per home", "See what each listing earned and spent, booking by booking."],
      ["check", "Turnover tasks", "Give cleaning and check-in work to your team when a booking comes in."],
      ["link", "Owner accounts", "Owners see their own listings and their share, without a spreadsheet from you."],
    ],
    cta: { label: "Book a demo for your listings", href: "/demo?interest=Vacation%20rentals" },
  },
  "/solutions/boutique-hotels": {
    label: "Boutique hotels",
    metaTitle: "Software for boutique hotels",
    title: "Every room type. One front desk view.",
    description: "Map room types and rates to your booking sites, follow the day's arrivals and departures, and keep housekeeping in the same place.",
    heading: "What changes for your rooms",
    introduction: "Room inventory, bookings and the day's work sit in one dashboard, so your front desk and housekeeping work from the same picture.",
    cards: [
      ["building", "Room types and rates", "Map each room type and its rates to the channels you sell on, and keep availability per room type in one place."],
      ["calendar", "Arrivals and departures", "See who is checking in and out today, with guest details beside each booking."],
      ["check", "Housekeeping and tasks", "Send cleaning and maintenance work to your team and track it to done."],
      ["sparkles", "Reports", "Follow revenue and expenses for the property from one overview."],
    ],
    cta: { label: "Book a demo for your hotel", href: "/demo?interest=Boutique%20hotels" },
  },
  "/solutions/serviced-apartments": {
    label: "Serviced apartments",
    metaTitle: "Software for serviced apartments",
    title: "Nightly and longer stays, on one calendar.",
    description: "Manage apartments across locations, keep short and long bookings on one calendar, and see income for each unit.",
    heading: "What changes for your apartments",
    introduction: "Corporate stays and nightly bookings need the same clear availability. Each apartment keeps its own calendar, guests and income.",
    cards: [
      ["calendar", "Stays of any length", "Nightly and monthly bookings sit on the same calendar, so each unit shows what is free."],
      ["wallet", "Income per apartment", "Track revenue and expenses for every unit and every location."],
      ["check", "Turnover between guests", "Assign cleaning and checks between stays to the right team member."],
      ["phone", "Mobile app", "Your team can see bookings and tasks from the mobile app."],
    ],
    cta: { label: "Book a demo for your apartments", href: "/demo?interest=Serviced%20apartments" },
  },
  "/solutions/property-managers": {
    label: "Property managers",
    metaTitle: "Software for property managers",
    title: "More owners. Clear statements.",
    description: "Run listings for many owners with partner accounts, earnings and expenses split per booking, and a clear view of what each owner is due.",
    heading: "What changes for your owners",
    introduction: "Each owner's listings, bookings and share sit in one place. You stop building statements by hand at the end of the month.",
    cards: [
      ["link", "Partner accounts", "Give each owner access to their own listings and their share of income."],
      ["wallet", "Split earnings and expenses", "Set each owner's share once, and see income and costs split for every booking."],
      ["sparkles", "Portfolio reports", "Follow bookings, revenue and expenses across every owner's listings."],
      ["check", "Team tasks", "Assign work across properties and see what is done."],
    ],
    cta: { label: "Book a demo for your portfolio", href: "/demo?interest=Property%20managers" },
  },
};

export const channelPages = Object.fromEntries(channels.map(({ name, slug, description }) => [
  `/integrations/${slug}`,
  {
    label: name,
    breadcrumb: { label: "Integrations", href: "/integrations" },
    metaTitle: `${name} channel manager`,
    title: `${name} and your other channels, on one calendar.`,
    description: `Connect your ${name} listings to Simplified Management. ${name} bookings land on your master calendar next to your other booking sites, and clashes are flagged for you to review.`,
    heading: `How ${name} fits in`,
    introduction: description,
    cards: [
      ["calendar", "One master calendar", `${name} bookings and your other channels update one calendar for each listing or room type.`],
      ["link", "Listings and rooms mapped once", `Our team matches each ${name} listing or room type to the right property during setup.`],
      ["wallet", "Income by channel", `See what ${name} and each other channel brings in, from your reports.`],
    ],
    note: "The connection method and the fields that sync depend on your account. Our team confirms both during setup.",
    cta: { label: `Ask about ${name}`, href: `/demo?channel=${encodeURIComponent(name)}` },
  },
]));
