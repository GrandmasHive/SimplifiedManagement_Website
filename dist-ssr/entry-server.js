import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { renderToString } from "react-dom/server";
import { Button, Input, Select, Card, ConfigProvider } from "antd";
import { createCache, StyleProvider, extractStyle } from "@ant-design/cssinjs";
import { useState, useEffect, useRef, useSyncExternalStore } from "react";
function Brand({ inverse = false }) {
  return /* @__PURE__ */ jsxs(
    "a",
    {
      className: `brand ${inverse ? "brand--inverse" : ""}`,
      href: "/",
      "aria-label": "Simplified Management home",
      children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            className: "brand-full-logo",
            src: "/images/logo-full.png",
            alt: "Simplified Management",
            width: "1013",
            height: "109"
          }
        ),
        /* @__PURE__ */ jsx(
          "img",
          {
            className: "brand-short-logo",
            src: "/images/logo-short.png",
            alt: "",
            width: "230",
            height: "230"
          }
        )
      ]
    }
  );
}
const paths = {
  lock: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "4", y: "10", width: "16", height: "11", rx: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" })
  ] }),
  shield: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z" }),
    /* @__PURE__ */ jsx("path", { d: "m8 12 3 3 5-6" })
  ] }),
  instagram: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "5" }),
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "4" }),
    /* @__PURE__ */ jsx("circle", { cx: "17.5", cy: "6.5", r: "0.8", fill: "currentColor", stroke: "none" })
  ] }),
  facebook: /* @__PURE__ */ jsx("path", { d: "M14 22v-9h3l.5-4H14V7c0-1.2.5-2 2-2h2V1.5A25 25 0 0 0 15 1c-3 0-5 2-5 5v3H7v4h3v9" }),
  youtube: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "2", y: "5", width: "20", height: "14", rx: "4" }),
    /* @__PURE__ */ jsx("path", { d: "m10 9 5 3-5 3Z", fill: "currentColor", stroke: "none" })
  ] }),
  linkedin: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M7 10v7m4 0v-7m0 3a3 3 0 0 1 6 0v4" }),
    /* @__PURE__ */ jsx("circle", { cx: "7", cy: "7", r: "0.8", fill: "currentColor", stroke: "none" })
  ] }),
  sparkles: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "m12 3 2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2Z" }),
    /* @__PURE__ */ jsx("path", { d: "m20 2 .6 1.4L22 4l-1.4.6L20 6l-.6-1.4L18 4l1.4-.6Z" })
  ] }),
  calendar: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M7 3v4m10-4v4M3 11h18m-13 5h2m4 0h2" })
  ] }),
  building: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("path", { d: "M4 21V5h10v16m0-11h6v11M2 21h20M8 9h2m-2 4h2m-2 4h2m7-3h1m-1 4h1" }) }),
  link: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("path", { d: "m10 14 4-4m-5 7-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m0 8a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-1 1" }) }),
  wallet: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M20 8V5H5a2 2 0 0 0 0 4h16v12H5a2 2 0 0 1-2-2V7" }),
    /* @__PURE__ */ jsx("path", { d: "M21 12h-5v5h5m-3-3v1" })
  ] }),
  phone: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "6", y: "2", width: "12", height: "20", rx: "3" }),
    /* @__PURE__ */ jsx("path", { d: "M10 5h4m-3 14h2" })
  ] }),
  check: /* @__PURE__ */ jsx("path", { d: "m5 12 4 4L19 6" }),
  menu: /* @__PURE__ */ jsx("path", { d: "M4 6h16M4 12h16M4 18h16" }),
  close: /* @__PURE__ */ jsx("path", { d: "m6 6 12 12M6 18 18 6" }),
  play: /* @__PURE__ */ jsx("path", { d: "m9 5 10 7-10 7Z" }),
  chevron: /* @__PURE__ */ jsx("path", { d: "m9 5 7 7-7 7" })
};
function Icon({ name, size = 24, ...props }) {
  return /* @__PURE__ */ jsx(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      ...props,
      children: paths[name]
    }
  );
}
const productRoutes = {
  "/services/property-management-software": "properties",
  "/services/channel-manager": "channels",
  "/services/calendar-sync": "calendar",
  "/services/partner-payouts": "partners"
};
const informationPages = {
  "/about": {
    label: "About",
    title: "More time for the stay. Less time on the admin.",
    description: "Simplified Management brings the work behind hospitality into one connected view for growing property businesses.",
    heading: "Built around the way your day works.",
    introduction: "A reservation touches more than a calendar. It affects your guests, your team, your channels and your owners. Bringing those workflows together makes the next step easier to see.",
    cards: [
      ["building", "Your portfolio, together", "From villas and holiday homes to serviced apartments, follow the properties you manage from one overview."],
      ["link", "Connected everyday work", "Keep bookings, availability and partner accounts connected instead of rebuilding the same information in separate tools."],
      ["phone", "A personal starting point", "Talk through your current workflow with our team in Pune and explore a setup that fits your operation."]
    ]
  },
  "/security": {
    label: "Trust & Security",
    title: "Your data, protected",
    description: "How Simplified Management is designed to protect your property, guest and payout data.",
    heading: "Security built into how the platform works",
    introduction: "A layered approach to how information travels, is stored, is accessed and is recovered.",
    cards: [
      ["lock", "Encryption in transit and at rest", "TLS secures platform connections, and stored data is designed to be encrypted."],
      ["shield", "Access controls and roles", "Role-based permissions give owners, managers and staff appropriate access, keeping partner and financial information restricted."],
      ["building", "Reliable uptime", "Established cloud infrastructure supports a platform designed for high availability."],
      ["calendar", "Regular backups", "Regular platform backups and recovery processes are designed to limit data loss and downtime."],
      ["check", "GDPR and India DPDP alignment", "The platform follows GDPR and India DPDP principles, with a way to raise personal data requests."],
      ["shield", "Privacy by design", "Collecting only necessary service data and considering privacy throughout feature design."]
    ],
    note: "Discuss specific compliance, certification or data-residency requirements with the team to confirm the fit for your portfolio."
  }
};
const legalPages = {
  "/privacy": {
    label: "Privacy",
    title: "Privacy Policy",
    description: "This policy covers this website and the demo request form only.",
    approved: true,
    lastUpdated: "3 July 2026",
    introduction: "This policy covers this website and the demo request form only. If you use the Simplified Management application as a hotel, guest, or staff member, see our",
    sections: [
      ["Who we are", 'This website is operated by Simplified Management ("Simplified Management", "we", "us"). We provide property management software and a channel manager for property operators. If you have questions about this policy, contact us at info@simplifiedmanagement.in.'],
      ["Information we collect", ["We collect information you provide directly, such as when you submit a demo request or contact form. This may include your name, business name, email address, phone number, details about your property portfolio, and any message you send us.", "We may also collect limited technical information automatically, such as your IP address, browser type, and how you use the site, to keep the site secure and improve it."]],
      ["How we use your information", "We use the information we collect to:", ["Respond to your demo requests, enquiries, and support messages;", "Schedule and deliver product demonstrations;", "Provide, maintain, and improve our website and services;", "Send you service-related communications you have requested;", "Comply with legal obligations and protect against misuse."]],
      ["Legal basis", "Where applicable, we process personal data on the basis of your consent, our legitimate interest in operating and growing our business, and to take steps at your request before entering into a contract."],
      ["Sharing your information", "We do not sell your personal data. We may share it with trusted service providers who help us operate the website and communicate with you (for example, hosting, analytics, and email providers), under obligations to protect it. We may also disclose information where required by law."],
      ["Data retention", "We keep personal data only for as long as needed for the purposes described above, to comply with legal obligations, and to resolve disputes."],
      ["Your rights", "Depending on your location, you may have rights to access, correct, delete, or restrict the use of your personal data, and to withdraw consent. We aim to handle personal data in line with the principles of the GDPR and India's Digital Personal Data Protection (DPDP) Act. To exercise any right, email us at info@simplifiedmanagement.in."],
      ["Security", "We use reasonable technical and organizational measures designed to protect personal data. No method of transmission or storage is completely secure, but we work to keep your information safe."],
      ["Changes to this policy", "We may update this policy from time to time. When we do, we will revise the date at the top of this page."],
      ["Contact us", "Simplified Management\nViman Nagar, Pune, Maharashtra, India\ninfo@simplifiedmanagement.in"]
    ]
  },
  "/app-privacy": {
    label: "App Privacy",
    title: "Privacy for the work behind every stay.",
    description: "A draft outline covering information used within the property management application.",
    sections: [
      ["Account and operational information", "The app's approved policy should cover account details, property records, reservations, guest information and partner accounts based on the application's actual data collection."],
      ["Connected services and device permissions", "Document the data exchanged with booking channels and any device permissions requested by the mobile app. Include the purpose of each permission and how it can be managed."],
      ["Access and responsibilities", "Clarify the responsibilities of the property operator and Simplified Management, including team access and the handling of guest information supplied by operators."],
      ["Export, retention and deletion", "Confirm account closure, data export and deletion procedures with the team. The final policy must specify actual retention periods and any records that must be retained."]
    ]
  },
  "/terms": {
    label: "Terms",
    title: "Terms of Use",
    description: "These Terms of Use apply to your access to and use of this website.",
    approved: true,
    lastUpdated: "3 July 2026",
    sections: [
      ["About these terms", 'This website is operated by Simplified Management ("Simplified Management", "we", "us"). These Terms of Use apply to your access to and use of this website. If you do not agree with them, please do not use the site.'],
      ["Use of the site", "You may use this site for lawful purposes only. You agree not to use it in any way that could damage, disable, or impair the site, or interfere with anyone else's use of it, and not to attempt unauthorized access to any part of the site or its systems."],
      ["Demo requests and submissions", "When you submit a demo request or contact form, you agree to provide accurate information and confirm you are authorized to share it. We use the details you submit to respond to you and arrange a demonstration, as described in our Privacy Policy. Submitting a request does not create any contract or obligation to purchase."],
      ["Intellectual property", "The content on this site, including text, graphics, logos, and design, is owned by or licensed to Simplified Management and is protected by applicable laws. You may not copy, reproduce, or distribute it without our prior written permission, except as allowed for normal viewing of the site."],
      ["Information and no warranty", `The information on this site is provided for general information about our products and is offered on an "as is" basis. Product features, pricing references, and any savings estimates are illustrative and may change. To the fullest extent permitted by law, we make no warranties, express or implied, about the accuracy or completeness of the site's content.`],
      ["Limitation of liability", "To the fullest extent permitted by law, Simplified Management will not be liable for any indirect, incidental, or consequential loss arising from your use of, or inability to use, this website."],
      ["Third-party links", "This site may contain links to third-party websites. We are not responsible for the content or practices of those sites, and links do not imply our endorsement."],
      ["Changes to these terms", "We may update these terms from time to time. When we do, we will revise the date at the top of this page. Your continued use of the site means you accept the updated terms."],
      ["Governing law", "These terms are governed by the laws of India, and any disputes will be subject to the jurisdiction of the courts of Pune, Maharashtra."],
      ["Contact us", "Simplified Management\nViman Nagar, Pune, Maharashtra, India\ninfo@simplifiedmanagement.in"]
    ]
  },
  "/dpa": {
    label: "Legal",
    title: "Data Processing Agreement",
    metadataTitle: "Data Processing Agreement",
    description: "This Data Processing Agreement (DPA) forms part of the agreement between Simplified Management and each customer using the Platform, and governs how we process personal data on their behalf.",
    approved: true,
    lastUpdated: "19 August 2026",
    introduction: 'This DPA forms part of the agreement between Simplified Management Private Limited (CIN U62099PN2026PTC254686) ("Processor", "we") and the customer identified in the applicable order form or account signup ("Fiduciary", "you", "Customer") for use of the Simplified Management application (the "Platform"). It should be read alongside our App Privacy Policy and Terms of Use.',
    sections: [
      ["1. Roles", [`The Customer is the Data Fiduciary for all personal data of its guests and staff processed through the Platform, as defined under the Digital Personal Data Protection Act 2023 ("DPDP Act"). The Customer determines the purpose and means of processing that data. The Processor processes that data solely on the Customer's documented instructions, which are given by the Customer's use of the Platform's features and any written instruction the Customer separately provides.`, "This DPA does not apply to personal data the Processor holds about the Customer's own account users (name, email, login records, billing data) — that relationship is governed by the Terms of Use, under which the Processor acts as Data Fiduciary directly."]],
      ["2. Scope of processing", [], null, {
        headers: ["", ""],
        caption: "Scope of processing",
        rows: [
          ["Subject matter", "Provision of the Platform: reservation management, housekeeping and staff task routing, laundry and inventory tracking, guest check-in and identity document handling, invoicing and GST documentation, and reporting"],
          ["Duration", "The term of the Customer's subscription, plus the retention periods in §6"],
          ["Nature of processing", "Storage, display, computation (occupancy/revenue reporting), transmission (sync with the Customer's PMS), deletion"],
          ["Categories of data subjects", "The Customer's guests; the Customer's staff (housekeepers, supervisors, admins)"],
          ["Categories of personal data", "See App Privacy Policy §4 — reservation data, guest identity documents, Form C / foreign-national records, invoice and payment data, staff assignment records"]
        ]
      }],
      ["3. Processor obligations", "The Processor shall:", [
        "Process personal data only on the Customer's documented instructions, including regarding cross-border transfer — noting that, per App Privacy Policy §7, all processing currently occurs on infrastructure located in India",
        "Ensure personnel authorized to process the data are bound by confidentiality",
        "Implement the security measures described in §7 below",
        "Assist the Customer, at the Customer's reasonable request, in responding to data principal requests (access, correction, erasure) it receives regarding its guests or staff",
        "Notify the Customer without undue delay after becoming aware of a personal data breach affecting the Customer's data (see §4)",
        "Delete or return all personal data at the end of the relationship, per §6, unless retention is required by law",
        "Make available to the Customer the information reasonably necessary to demonstrate compliance with this DPA",
        "Not engage a sub-processor without the authorization in §5"
      ]],
      ["4. Breach notification", "The Processor will notify the Customer within 72 hours of becoming aware of a personal data breach affecting the Customer's data, including: the nature of the breach, categories and approximate number of data subjects and records affected, likely consequences, and measures taken or proposed. The Customer remains responsible for any notification obligations it has to the Data Protection Board of India or to affected individuals."],
      ["5. Sub-processors", "The Customer authorizes the Processor to engage the following sub-processors, each bound by written terms no less protective than this DPA:", null, {
        headers: ["Sub-processor", "Purpose"],
        caption: "Authorized sub-processors",
        rows: [
          ["Supabase", "Database, authentication, and file storage"],
          ["MSG91", "WhatsApp messaging (booking confirmations, check-in links, guest communications)"],
          ["The Customer's own PMS provider (eZee Technosys or iPMS247)", "Reservation data source"],
          ["MakeMyTrip / Goibibo", "Booking and cancellation sync, where active"]
        ],
        after: "The Processor will notify the Customer of any intended change to this list at least 30 days in advance, giving the Customer the opportunity to object on reasonable data-protection grounds."
      }],
      ["6. Retention and deletion", "The Processor will retain and delete Customer data in line with the schedule in App Privacy Policy §6. On termination of the Customer's subscription, the Processor will delete all Customer data within 90 days, except data it is required to retain by law (statutory GST/invoice records to 6 years; other categories per the same schedule)."],
      ["7. Security measures", "The Processor maintains: role-based access control differentiating access levels within the Platform; encryption of data in transit; access logging; and restricted internal access on a need-to-know basis. Details available on request."],
      ["8. Audit", "The Customer may request, no more than once per 12 months, evidence of the Processor's compliance with this DPA (e.g. a summary of security controls or a relevant certification). On-site audits, if required, will be scheduled by mutual agreement."],
      ["9. Liability", "Governed by the limitation of liability terms in the Customer's Terms of Use, except where the DPDP Act or other applicable law prevents such limitation."],
      ["10. Precedence", "In the event of conflict between this DPA and the Terms of Use on matters of personal data processing, this DPA controls."],
      ["Contact us", "Simplified Management Private Limited\nViman Nagar, Pune, Maharashtra, India\nprivacy@simplifiedmanagement.in"]
    ]
  }
};
const footerPageMetadata = {
  ...Object.fromEntries(Object.entries(informationPages).map(([path, page]) => [path, [page.label, page.description]])),
  ...Object.fromEntries(Object.entries(legalPages).map(([path, page]) => [path, [page.metadataTitle || page.label, page.description]])),
  "/services/property-management-software": ["Property Management Software", "Manage properties, reservations, guests and team tasks in one connected view."],
  "/services/channel-manager": ["Channel Manager", "Explore connected booking channels and a clearer availability workflow."],
  "/services/calendar-sync": ["Calendar Sync", "Keep reservations and availability aligned through one master calendar."],
  "/services/partner-payouts": ["Partner Payouts", "Follow booking income, expenses and each partner's share."],
  "/roi-calculator": ["ROI Calculator", "Estimate monthly manual hours saved, operations cost savings and revenue protected across your portfolio."],
  "/resources": ["Free Templates", "Download practical templates for property operations, channel checks and owner reporting."],
  "/compare": ["Compare", "Compare Simplified Management with Hostaway, Guesty and Lodgify for property operations in India."]
};
const competitors = [
  { slug: "hostaway", name: "Hostaway", description: "Compare capabilities operators tell us matter when choosing between Hostaway and Simplified Management." },
  { slug: "guesty", name: "Guesty", description: "See how Simplified Management approaches OTA coverage, payouts, and support next to Guesty." },
  { slug: "lodgify", name: "Lodgify", description: "A fair look at what matters when weighing Lodgify against Simplified Management." }
];
const comparisonBenefits = [
  "Coverage for India OTAs like MakeMyTrip and Goibibo, alongside Airbnb, Booking.com, Agoda, and Expedia",
  "Partner accounts that split earnings and expenses automatically, per booking",
  "Two-way calendar sync to help keep the same night from being double-sold",
  "Local support in your time zone, based in Viman Nagar, Pune"
];
const comparisonCapabilities = [
  ["link", "India OTA coverage", "Distribute and sync across India-focused OTAs like MakeMyTrip and Goibibo, alongside Airbnb, Booking.com, Agoda, Expedia, and Vrbo, from one dashboard."],
  ["wallet", "Partner payouts", "Allocate properties to partners and automatically split earnings and expenses per booking, with transparent statements for every co-owner."],
  ["calendar", "Calendar sync", "Two-way availability sync keeps every channel aligned, so the same night is never double-sold."],
  ["phone", "Local support", "A team based in Viman Nagar, Pune, in your time zone, that understands the OTAs and payment flows you work with."]
];
const navigation = [
  { href: "/services", label: "Product" },
  { href: "/solutions", label: "Solutions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/integrations", label: "Integrations" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/#ai-assistant", label: "AI Assistant", badge: "New", highlight: true }
];
const pageMetadata = {
  ...footerPageMetadata,
  ...Object.fromEntries(competitors.map((competitor) => [`/compare/${competitor.slug}`, [`Simplified Management vs ${competitor.name}`, competitor.description]])),
  "/": [
    "Every property, connected",
    "Connect properties, booking channels and partner accounts with Simplified Management."
  ],
  "/services": [
    "Product",
    "Explore property management, channel connections, calendars, partner payouts and the AI Assistant."
  ],
  "/solutions": [
    "Solutions",
    "Property management for vacation rentals, boutique hotels, serviced apartments and property managers."
  ],
  "/pricing": [
    "Pricing",
    "Compare Owners and Hotels pricing, with GST-inclusive rates and monthly or yearly billing."
  ],
  "/integrations": [
    "Integrations",
    "Explore the booking channels listed by Simplified Management and plan your connections."
  ],
  "/blog": [
    "Blog",
    "Published guides on channel management, OTA distribution and property operations from Simplified Management."
  ],
  "/contact": [
    "Contact",
    "Talk to Simplified Management in Pune about your property operations."
  ],
  "/demo": [
    "Request Demo",
    "Request a personal Simplified Management walkthrough around your properties and priorities."
  ]
};
function Header({ path = "/" }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsx(
    "header",
    {
      className: `site-header ${path === "/" ? "site-header--home" : ""} ${scrolled ? "site-header--scrolled" : ""}`,
      children: /* @__PURE__ */ jsxs("div", { className: "container header-inner", children: [
        /* @__PURE__ */ jsx(Brand, {}),
        /* @__PURE__ */ jsx(
          "button",
          {
            className: "menu-toggle",
            "aria-label": open ? "Close menu" : "Open menu",
            "aria-expanded": open,
            "aria-controls": "site-nav",
            onClick: () => setOpen(!open),
            children: /* @__PURE__ */ jsx(Icon, { name: open ? "close" : "menu" })
          }
        ),
        /* @__PURE__ */ jsxs(
          "nav",
          {
            id: "site-nav",
            "aria-label": "Main navigation",
            className: open ? "navigation navigation--open" : "navigation",
            children: [
              navigation.map((link) => /* @__PURE__ */ jsxs(
                "a",
                {
                  href: link.href,
                  className: link.highlight ? "nav-ai-link" : void 0,
                  "aria-current": path === link.href || link.href === "/blog" && path.startsWith("/blog/") ? "page" : void 0,
                  onClick: () => setOpen(false),
                  children: [
                    link.highlight && /* @__PURE__ */ jsx(Icon, { name: "sparkles", size: 14 }),
                    link.label,
                    link.badge && /* @__PURE__ */ jsx("span", { className: "nav-ai-badge", children: link.badge })
                  ]
                },
                link.href
              )),
              /* @__PURE__ */ jsx(
                "a",
                {
                  className: "header-login",
                  href: "https://app.simplifiedmanagement.in/login",
                  onClick: () => setOpen(false),
                  children: "Login"
                }
              ),
              /* @__PURE__ */ jsx(
                Button,
                {
                  type: "primary",
                  className: "button button--small",
                  href: "/demo",
                  onClick: () => setOpen(false),
                  children: "Request Demo"
                }
              )
            ]
          }
        )
      ] })
    }
  );
}
const founder = {
  name: "Sanket Modi",
  title: "Founder and CEO",
  bio: "Sanket Modi is the founder and CEO of Simplified Management. Sanket also founded and leads B2BinDemand, a global B2B demand generation company, GTM Publications, a B2B technology media network, and Gaandiva and Grandma's Hive.",
  linkedin: "https://www.linkedin.com/in/sanket-modi-b3b9b0274/",
  companies: [
    ["B2BinDemand", "https://www.b2bindemand.com"],
    ["GTM Publications", "https://www.gtmpublications.com"],
    ["Grandma's Hive", "https://grandmashive.com"]
  ]
};
const groups = {
  Product: [
    ["Property Management Software", "/services/property-management-software"],
    ["Channel Manager", "/services/channel-manager"],
    ["Calendar Sync", "/services/calendar-sync"],
    ["Partner Payouts", "/services/partner-payouts"]
  ],
  Company: [
    ["About", "/about"],
    ["Pricing", "/pricing"],
    ["Security", "/security"],
    ["ROI Calculator", "/roi-calculator"],
    ["Contact", "/contact"]
  ],
  Resources: [
    ["Blog", "/blog"],
    ["Free Templates", "/resources"],
    ["Integrations", "/integrations"],
    ["Compare", "/compare"],
    ["Book a Demo", "/demo"],
    ["Privacy", "/privacy"],
    ["App Privacy", "/app-privacy"],
    ["Terms", "/terms"],
    ["DPA", "/dpa"]
  ]
};
const socials = [
  ["Instagram", "instagram", "https://www.instagram.com/simplified_management.in/"],
  ["Facebook", "facebook", "https://www.facebook.com/profile.php?id=61591756372165"],
  ["YouTube", "youtube", "https://www.youtube.com/"],
  ["LinkedIn", "linkedin", "https://www.linkedin.com/"]
];
function Footer() {
  return /* @__PURE__ */ jsx("footer", { className: "site-footer", children: /* @__PURE__ */ jsxs("div", { className: "container", children: [
    /* @__PURE__ */ jsxs("div", { className: "footer-top", children: [
      /* @__PURE__ */ jsxs("div", { className: "footer-brand", children: [
        /* @__PURE__ */ jsx(Brand, { inverse: true }),
        /* @__PURE__ */ jsx("p", { children: "A clearer way to run the business behind every stay." })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { children: "Contact" }),
        /* @__PURE__ */ jsxs("address", { className: "footer-address", children: [
          "Viman Nagar, Pune,",
          /* @__PURE__ */ jsx("br", {}),
          "Maharashtra, India"
        ] }),
        /* @__PURE__ */ jsx("a", { href: "tel:+919824004043", children: "+91 98240 04043" }),
        /* @__PURE__ */ jsx("a", { href: "mailto:info@simplifiedmanagement.in", children: "info@simplifiedmanagement.in" }),
        /* @__PURE__ */ jsx("div", { className: "footer-socials", "aria-label": "Social media", children: socials.map(([label, icon, href]) => /* @__PURE__ */ jsx(
          "a",
          {
            href,
            "aria-label": label,
            title: label,
            target: "_blank",
            rel: "noopener noreferrer",
            children: /* @__PURE__ */ jsx(Icon, { name: icon, size: 21 })
          },
          icon
        )) })
      ] }),
      Object.entries(groups).map(([heading, links]) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { children: heading }),
        links.map(([label, path]) => /* @__PURE__ */ jsx("a", { href: path, children: label }, path))
      ] }, heading))
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "footer-bottom", children: [
      /* @__PURE__ */ jsxs("span", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Simplified Management. All rights reserved. Founded by ",
        /* @__PURE__ */ jsx("a", { href: "/about#leadership", children: founder.name }),
        ", ",
        founder.title,
        "."
      ] }),
      /* @__PURE__ */ jsx("span", { children: "Proudly made in India" })
    ] })
  ] }) });
}
function LogoIntro() {
  const [phase, setPhase] = useState("hold");
  useEffect(() => {
    if (sessionStorage.getItem("sm-intro-done")) {
      setPhase("gone");
      return;
    }
    sessionStorage.setItem("sm-intro-done", "1");
    const t1 = setTimeout(() => setPhase("fly"), 900);
    const t2 = setTimeout(() => setPhase("gone"), 1550);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  if (phase === "gone") return null;
  return /* @__PURE__ */ jsx("div", { className: `logo-intro${phase === "fly" ? " logo-intro--fly" : ""}`, "aria-hidden": "true", children: /* @__PURE__ */ jsx("div", { className: "logo-intro-inner", children: /* @__PURE__ */ jsx("img", { src: "/images/logo-full.png", alt: "" }) }) });
}
const teamNote = "Simplified Management started from a familiar frustration: bookings spread across spreadsheets, WhatsApp groups and separate OTA dashboards, with no single place that told the whole story. We're a small team based in Pune, so when you book a demo, you're talking to people who actually work on the product, not a script.";
const photography = {
  hero: "/images/hero-bg.jpg",
  interior: "https://images.pexels.com/photos/34166564/pexels-photo-34166564/free-photo-of-modern-cozy-apartment-living-room-interior-design.jpeg?auto=compress&cs=tinysrgb&w=1300"
};
const features = [
  {
    id: "properties",
    icon: "building",
    label: "Property management",
    title: "An organised day starts with one clear view.",
    description: "Manage reservations, guests and everyday tasks across your portfolio. Follow occupancy, revenue and expenses from a single overview.",
    points: [
      "Unified bookings across 10–500+ listings",
      "Revenue and expense tracking",
      "Guests, tasks and staff together"
    ]
  },
  {
    id: "channels",
    icon: "link",
    label: "Channel management",
    title: "More channels. A more connected calendar.",
    description: "Connect the booking channels you already use. Map listings, rooms and rates, then manage availability and reservations through your master calendar.",
    points: [
      "Indian and international OTA connections",
      "Shared room and rate mapping",
      "Automatic channel updates"
    ]
  },
  {
    id: "partners",
    icon: "wallet",
    label: "Payments & Expense Tracking",
    title: "Every rupee in, every rupee out, in one place.",
    description: "Track revenue, cash collected and expenses from a single payments view. Follow payroll, operating costs and other expense categories without juggling separate spreadsheets.",
    points: [
      "Revenue, cash collected and total expenses at a glance",
      "Payroll, operating expenses and other cost categories",
      "Monthly totals you can review property by property"
    ]
  },
  {
    id: "calendar",
    icon: "calendar",
    label: "Calendar sync",
    title: "One calendar keeps your channels aligned.",
    description: "Two-way availability updates help reduce manual calendar changes and the risk of selling the same night twice.",
    points: [
      "One master booking calendar",
      "Availability updates across channels",
      "Less manual calendar work"
    ]
  }
];
const solutions = [
  {
    id: "rentals",
    label: "Villas & vacation rentals",
    title: "Individual stays. One organised portfolio.",
    description: "Give every villa and holiday home its own identity while keeping reservations and operations connected across your business.",
    tags: ["Portfolio visibility", "Booking channels", "Owner accounts"]
  },
  {
    id: "apartments",
    label: "Serviced apartments",
    title: "Keep your city stays moving smoothly.",
    description: "See arrivals and departures across apartments and locations. Give your team a shared starting point for the day.",
    tags: ["Multi-location overview", "Guest information", "Daily activity"]
  },
  {
    id: "operators",
    label: "Property operators",
    title: "Make space for your next property.",
    description: "As your portfolio grows, keep the essential workflows together. Explore the setup and support that fit your operation.",
    tags: ["Connected workflows", "Portfolio reporting", "Onboarding support"]
  }
];
const faqs = [
  {
    question: "Is this right for my property business?",
    answer: "Simplified Management is designed for hospitality operators managing multiple properties, including villas, vacation rentals and serviced apartments. A walkthrough helps you evaluate the fit for your portfolio."
  },
  {
    question: "Which booking channels can I connect?",
    answer: "The platform lists Airbnb, Booking.com, Agoda, Expedia, Vrbo, MakeMyTrip and Goibibo. Our team can walk you through the connection setup for your channels."
  },
  {
    question: "What can the AI Assistant actually do?",
    answer: `Ask it things like "What was occupancy last month?", "Who is arriving today?", "Show every unit by month" or "Which platform brings in the most bookings?" in plain language, and it answers from your own portfolio data, right from inside the dashboard. It will also tell you plainly when something is outside what it can answer yet. Bring your own questions to the demo and we'll show you exactly what it can do for your operation.`
  },
  {
    question: "Can I see the actual app before deciding?",
    answer: "Yes. Ask for a mobile app walkthrough as part of your demo so you can explore the real screens and available workflows."
  },
  {
    question: "How does pricing work?",
    answer: "Pricing is based on your number of listings. Starter, Growth and Scale plans cover different portfolio sizes; your exact quote is confirmed during a demo."
  },
  {
    question: "How do we get started?",
    answer: "Start with a conversation about your properties and current workflows. From there, the team can explain setup requirements and plan your onboarding."
  }
];
function Hero() {
  return /* @__PURE__ */ jsx(
    "section",
    {
      className: "hero container",
      style: { "--hero-image": `url("${photography.hero}")` },
      children: /* @__PURE__ */ jsxs("div", { className: "hero-copy", children: [
        /* @__PURE__ */ jsxs("p", { className: "eyebrow reveal", children: [
          /* @__PURE__ */ jsx("span", { className: "eyebrow-line" }),
          " PROPERTY MANAGEMENT, CONNECTED"
        ] }),
        /* @__PURE__ */ jsxs("h1", { className: "reveal reveal-delay-1", children: [
          "Every property.",
          /* @__PURE__ */ jsx("br", {}),
          "One ",
          /* @__PURE__ */ jsx("span", { children: "organised" }),
          /* @__PURE__ */ jsx("br", {}),
          "day."
        ] }),
        /* @__PURE__ */ jsx("p", { className: "hero-description reveal reveal-delay-2", children: "Property management and channel distribution for operators with 10–500+ listings. Keep calendars connected and partner payouts organised, from one dashboard." }),
        /* @__PURE__ */ jsxs("div", { className: "hero-actions reveal reveal-delay-3", children: [
          /* @__PURE__ */ jsx(Button, { type: "primary", href: "/demo", className: "button", children: "Let's book your demo" }),
          /* @__PURE__ */ jsx("a", { href: "#platform", className: "quiet-link", children: "Explore the platform" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hero-assurance reveal reveal-delay-4", children: [
          /* @__PURE__ */ jsx(Icon, { name: "check", size: 17 }),
          /* @__PURE__ */ jsx("span", { children: "A personal walkthrough for your property business" })
        ] }),
        /* @__PURE__ */ jsxs("a", { href: "#ai-assistant", className: "ai-pill reveal reveal-delay-4", children: [
          /* @__PURE__ */ jsx(Icon, { name: "sparkles", size: 15 }),
          "Discover the AI Assistant"
        ] })
      ] })
    }
  );
}
const channels = [
  {
    name: "Airbnb",
    logo: "/images/channels/airbnb.png",
    description: "Connect your home and vacation-rental listings to your central availability workflow."
  },
  {
    name: "Booking.com",
    logo: "/images/channels/booking.svg",
    description: "Bring hotel, apartment and holiday-home reservations into your portfolio view."
  },
  {
    name: "Agoda",
    logo: "/images/channels/agoda.svg",
    description: "Explore the connection for the properties and room inventory you list on Agoda."
  },
  {
    name: "Expedia",
    logo: "/images/channels/expedia.png",
    description: "Discuss your Expedia listings, rate plans and reservation workflow with our team."
  },
  {
    name: "Vrbo",
    logo: "/images/channels/vrbo.png",
    description: "Keep vacation-home availability connected with the other channels you use."
  },
  {
    name: "MakeMyTrip",
    logo: "/images/channels/makemytrip.png",
    description: "Include your MakeMyTrip listings in a connected workflow for Indian travellers."
  },
  {
    name: "Goibibo",
    logo: "/images/channels/goibibo.png",
    description: "Review the setup for Goibibo inventory, bookings and availability."
  }
];
const LogoList = () => channels.map((c) => /* @__PURE__ */ jsx(
  "a",
  {
    href: "/integrations",
    "aria-label": `Explore ${c.name} integration`,
    className: "channel-logo",
    "data-tooltip": c.name,
    children: /* @__PURE__ */ jsx("img", { src: c.logo, alt: c.name, loading: "lazy" })
  },
  c.name
));
function Channels() {
  return /* @__PURE__ */ jsxs("section", { className: "channels", children: [
    /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("p", { className: "reveal", children: "Your channels. One connected conversation." }) }),
    /* @__PURE__ */ jsx("div", { className: "channel-marquee-wrap", children: /* @__PURE__ */ jsxs("div", { className: "channel-names channel-names--scroll", children: [
      /* @__PURE__ */ jsx(LogoList, {}),
      /* @__PURE__ */ jsx(LogoList, {}),
      /* @__PURE__ */ jsx(LogoList, {}),
      /* @__PURE__ */ jsx(LogoList, {})
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsx("div", { className: "channel-names channel-names--static reveal reveal-delay-1", children: /* @__PURE__ */ jsx(LogoList, {}) }),
      /* @__PURE__ */ jsx("small", { className: "reveal reveal-delay-2", children: "Explore supported connections and synchronisation methods with our team." })
    ] })
  ] });
}
const featureScreenshots = {
  properties: {
    src: "/images/properties-overview.png",
    width: 1917,
    height: 865,
    alt: "Simplified Management properties screen showing total properties, average occupancy, top performing and needs attention stats, with property cards for occupancy, revenue and reservations",
    caption: "Actual property management dashboard"
  },
  channels: {
    src: "/images/reservations-overview.png",
    width: 1917,
    height: 868,
    alt: "Simplified Management reservations screen showing total reservations, confirmed, cancelled and pending stats, with a reservation list of guests, stays, revenue, status and channel sources",
    caption: "Actual channel management bookings view"
  },
  partners: {
    src: "/images/payments-expenses-overview.png",
    width: 1917,
    height: 863,
    alt: "Simplified Management payments screen showing revenue received, cash collected and total expenses, with a payroll tab tracking expenses by employee alongside operating expenses, surplus distributions and other expense categories",
    caption: "Actual payments and expense tracking view"
  },
  calendar: {
    src: "/images/calendar-sync.png",
    width: 1917,
    height: 931,
    alt: "Simplified Management reservation calendar showing properties, daily rates, bookings and blocked dates across October 2026",
    caption: "Actual reservation calendar view"
  }
};
function FeatureShowcase({ productPage = false }) {
  const [active, setActive] = useState(null);
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: productPage ? "product-features" : "platform",
      className: "help-showcase section",
      "aria-labelledby": productPage ? "product-help-title" : "home-help-title",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "container help-heading reveal", children: [
          /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "The Platform" }),
          /* @__PURE__ */ jsx("h2", { id: productPage ? "product-help-title" : "home-help-title", children: "Everything you need to run distribution" }),
          /* @__PURE__ */ jsx("p", { children: "One connected system for listings, calendars, channels, and payouts, built for operators running 10 to 500+ listings." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "help-rows", children: features.map((feature, index) => {
          const screenshot = featureScreenshots[feature.id];
          return /* @__PURE__ */ jsxs(
            "article",
            {
              id: productPage ? feature.id : `home-${feature.id}`,
              "data-feature": feature.id,
              className: `help-row reveal reveal-delay-${Math.min(index + 1, 4)} ${active === feature.id ? "help-row--active" : ""}`,
              onPointerEnter: (event) => {
                if (event.pointerType === "mouse") setActive(feature.id);
              },
              onPointerLeave: (event) => {
                if (event.pointerType === "mouse") setActive(null);
              },
              onBlur: (event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setActive(null);
              },
              children: [
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    className: "help-trigger container",
                    "aria-expanded": active === feature.id,
                    "aria-controls": `${productPage ? "product" : "home"}-${feature.id}-details`,
                    onFocus: (event) => {
                      if (event.currentTarget.matches(":focus-visible")) setActive(feature.id);
                    },
                    onClick: (event) => {
                      if (event.detail === 0 || window.matchMedia("(hover: none)").matches)
                        setActive((previous) => previous === feature.id ? null : feature.id);
                    },
                    children: [
                      /* @__PURE__ */ jsxs("span", { className: "help-number", "aria-hidden": "true", children: [
                        "0",
                        index + 1
                      ] }),
                      /* @__PURE__ */ jsx("span", { children: feature.label }),
                      /* @__PURE__ */ jsx("span", { className: "help-trigger-symbol", "aria-hidden": "true", children: active === feature.id ? "−" : "+" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    id: `${productPage ? "product" : "home"}-${feature.id}-details`,
                    className: "help-details",
                    "aria-hidden": active !== feature.id,
                    inert: active !== feature.id,
                    children: /* @__PURE__ */ jsx("div", { className: "help-details-clip", children: /* @__PURE__ */ jsxs("div", { className: "container help-row-inner", children: [
                      /* @__PURE__ */ jsxs("span", { className: "help-number", "aria-hidden": "true", children: [
                        "0",
                        index + 1
                      ] }),
                      /* @__PURE__ */ jsxs("figure", { className: "help-screenshot", children: [
                        /* @__PURE__ */ jsx(
                          "img",
                          {
                            src: screenshot.src,
                            alt: screenshot.alt,
                            width: screenshot.width,
                            height: screenshot.height,
                            loading: "lazy"
                          }
                        ),
                        /* @__PURE__ */ jsx("figcaption", { children: screenshot.caption })
                      ] }),
                      /* @__PURE__ */ jsxs("div", { className: "help-copy", children: [
                        /* @__PURE__ */ jsx("h3", { children: feature.label }),
                        /* @__PURE__ */ jsx("p", { className: "help-benefit", children: feature.title }),
                        /* @__PURE__ */ jsx("p", { children: feature.description }),
                        /* @__PURE__ */ jsx("ul", { children: feature.points.map((point) => /* @__PURE__ */ jsxs("li", { children: [
                          /* @__PURE__ */ jsx(Icon, { name: "check", size: 17 }),
                          point
                        ] }, point)) }),
                        /* @__PURE__ */ jsx(
                          "a",
                          {
                            className: "quiet-link",
                            href: productPage ? feature.id === "channels" ? "/integrations" : "/demo" : `/services#${feature.id}`,
                            children: productPage ? feature.id === "channels" ? "Explore booking channels" : "Explore this in your demo" : "Explore this feature"
                          }
                        )
                      ] })
                    ] }) })
                  }
                )
              ]
            },
            feature.id
          );
        }) })
      ]
    }
  );
}
function Platform() {
  return /* @__PURE__ */ jsx(FeatureShowcase, {});
}
function Solutions() {
  const [selected, setSelected] = useState(0);
  const solution = solutions[selected];
  return /* @__PURE__ */ jsx("section", { id: "solutions", className: "solutions-section", children: /* @__PURE__ */ jsxs("div", { className: "container solutions-layout", children: [
    /* @__PURE__ */ jsxs("div", { className: "solutions-photo reveal", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: photography.interior,
          alt: "Contemporary furnished apartment with a comfortable living area and kitchen",
          loading: "lazy",
          width: "800",
          height: "900"
        }
      ),
      /* @__PURE__ */ jsx("span", { children: "EVERY SPACE HAS A STORY." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "solutions-copy reveal reveal-delay-1", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "BUILT AROUND YOUR BUSINESS" }),
      /* @__PURE__ */ jsxs("h2", { children: [
        "Different places.",
        /* @__PURE__ */ jsx("br", {}),
        "The same peace of mind."
      ] }),
      /* @__PURE__ */ jsx("div", { className: "solution-options", "aria-label": "Property type", children: solutions.map((item, index) => /* @__PURE__ */ jsx(
        "button",
        {
          "aria-pressed": selected === index,
          onClick: () => setSelected(index),
          children: item.label
        },
        item.id
      )) }),
      /* @__PURE__ */ jsxs("div", { className: "solution-detail fade-swap", "aria-live": "polite", children: [
        /* @__PURE__ */ jsx("h3", { children: solution.title }),
        /* @__PURE__ */ jsx("p", { children: solution.description }),
        /* @__PURE__ */ jsx("ul", { children: solution.tags.map((tag) => /* @__PURE__ */ jsx("li", { children: tag }, tag)) })
      ] }, solution.id),
      /* @__PURE__ */ jsx("a", { className: "quiet-link", href: "/solutions", children: "Let's talk about your properties" })
    ] })
  ] }) });
}
function MobileApp() {
  const [view, setView] = useState("dashboard");
  return /* @__PURE__ */ jsxs("section", { id: "app", className: "section container app-layout", children: [
    /* @__PURE__ */ jsxs("div", { className: "app-copy reveal", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "HOSPITALITY IS ALWAYS ON THE MOVE" }),
      /* @__PURE__ */ jsxs("h2", { children: [
        "Your day doesn't",
        /* @__PURE__ */ jsx("br", {}),
        "stop at your desk."
      ] }),
      /* @__PURE__ */ jsx("p", { children: "Keep your operation close with the Simplified Management app. Explore the mobile experience and the workflows available to your team." }),
      /* @__PURE__ */ jsx(Button, { type: "primary", className: "button", href: "/demo", children: "Include the app in my demo" }),
      /* @__PURE__ */ jsxs("div", { className: "app-detail", children: [
        /* @__PURE__ */ jsx(Icon, { name: "phone", size: 24 }),
        /* @__PURE__ */ jsxs("span", { children: [
          "Your properties, within reach.",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("small", { children: "Ask our team for an actual app walkthrough." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: "mobile-view-switch",
          "aria-label": "Choose mobile screenshot",
          children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                "aria-pressed": view === "dashboard",
                onClick: () => setView("dashboard"),
                children: "Dashboard"
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                "aria-pressed": view === "menu",
                onClick: () => setView("menu"),
                children: "Menu"
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "app-stage reveal reveal-delay-1", children: [
      /* @__PURE__ */ jsxs("span", { className: "app-stage-caption", children: [
        "A LITTLE CLARITY.",
        /* @__PURE__ */ jsx("br", {}),
        "WHEREVER YOU ARE."
      ] }),
      /* @__PURE__ */ jsx("div", { className: "phone-mockup phone-mockup--actual", children: /* @__PURE__ */ jsx(
        "img",
        {
          src: view === "dashboard" ? "/images/mobile-dashboard.png" : "/images/mobile-menu.png",
          alt: view === "dashboard" ? "Actual Simplified Management mobile dashboard showing revenue and expenses, system alerts and quick actions. The screen contains demo data." : "Actual Simplified Management mobile menu showing properties, availability calendar, reservations, payments, guest profiles, housekeeping, laundry, inventory and other operations.",
          loading: "lazy",
          width: view === "dashboard" ? 277 : 352,
          height: view === "dashboard" ? 603 : 757,
          className: "fade-swap"
        },
        view
      ) }),
      /* @__PURE__ */ jsx("p", { className: "app-sample-note", children: "Actual mobile view · demo data" })
    ] })
  ] });
}
const steps = [
  {
    label: "LET’S TALK",
    title: "Start with your business.",
    description: "Tell us about your properties, channels and the work you want to simplify."
  },
  {
    label: "TAKE A LOOK",
    title: "Walk through the platform.",
    description: "Explore the workflows with our team and get answers to your questions."
  },
  {
    label: "MAKE A PLAN",
    title: "Set up for your next chapter.",
    description: "Discuss your quote, setup requirements and onboarding together."
  }
];
function GettingStarted() {
  return /* @__PURE__ */ jsx("section", { className: "getting-started", children: /* @__PURE__ */ jsxs("div", { className: "container", children: [
    /* @__PURE__ */ jsx("p", { className: "eyebrow reveal", children: "A HUMAN CONVERSATION. A CLEAR NEXT STEP." }),
    /* @__PURE__ */ jsxs("h2", { className: "reveal reveal-delay-1", children: [
      "Getting started should",
      /* @__PURE__ */ jsx("br", {}),
      "feel simple, too."
    ] }),
    /* @__PURE__ */ jsx("div", { className: "steps-grid", children: steps.map((step, index) => /* @__PURE__ */ jsxs(
      "article",
      {
        className: `reveal reveal-delay-${index + 2}`,
        children: [
          /* @__PURE__ */ jsxs("span", { className: "step-index", children: [
            "0",
            index + 1
          ] }),
          /* @__PURE__ */ jsx("small", { children: step.label }),
          /* @__PURE__ */ jsx("h3", { children: step.title }),
          /* @__PURE__ */ jsx("p", { children: step.description })
        ]
      },
      step.label
    )) })
  ] }) });
}
function FAQ() {
  return /* @__PURE__ */ jsxs("section", { id: "questions", className: "section container faq-layout", children: [
    /* @__PURE__ */ jsxs("div", { className: "reveal", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "GOOD QUESTIONS, CLEAR ANSWERS" }),
      /* @__PURE__ */ jsxs("h2", { children: [
        "A few things",
        /* @__PURE__ */ jsx("br", {}),
        "before we talk."
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Still have a question?",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("a", { className: "quiet-link", href: "mailto:info@simplifiedmanagement.in", children: "Our team is here to help." })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "faq-list reveal reveal-delay-1", children: faqs.map((faq) => /* @__PURE__ */ jsxs("details", { children: [
      /* @__PURE__ */ jsxs("summary", { children: [
        faq.question,
        /* @__PURE__ */ jsx("span", { "aria-hidden": "true" })
      ] }),
      /* @__PURE__ */ jsx("p", { children: faq.answer })
    ] }, faq.question)) })
  ] });
}
const FORM_ENDPOINT = "https://formspree.io/f/maeolobz";
function Contact({ mode = "demo" }) {
  const isContact = mode === "contact";
  const params = new URLSearchParams(
    typeof window === "undefined" ? "" : window.location.search
  );
  const context = params.get("channel") ? `I'd like to discuss the ${params.get("channel")} connection.` : params.get("interest") ? `I'd like a walkthrough for ${params.get("interest")}.` : "";
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [portfolio, setPortfolio] = useState(void 0);
  const [interest, setInterest] = useState("The full platform");
  const portfolioRef = useRef(null);
  async function handleSubmit(event) {
    var _a;
    event.preventDefault();
    if (!portfolio) {
      setStatus("Please select your portfolio size.");
      (_a = portfolioRef.current) == null ? void 0 : _a.focus();
      return;
    }
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set(
      "_subject",
      isContact ? "Property management enquiry" : "Platform demo enquiry"
    );
    setSubmitting(true);
    setStatus("");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus(
        "Thank you — we've received your details and will be in touch shortly."
      );
      form.reset();
      setPortfolio(void 0);
      setInterest("The full platform");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus(
        "Something went wrong sending your enquiry. Please email us directly at info@simplifiedmanagement.in."
      );
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsx("section", { id: "contact", className: "contact-section", children: /* @__PURE__ */ jsxs("div", { className: "container contact-layout", children: [
    /* @__PURE__ */ jsxs("div", { className: "contact-copy reveal", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "MORE ROOM FOR WHAT MATTERS" }),
      /* @__PURE__ */ jsxs("h2", { children: [
        "Your next chapter",
        /* @__PURE__ */ jsx("br", {}),
        "starts with a",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("em", { children: "simpler day." })
      ] }),
      /* @__PURE__ */ jsx("p", { children: "Let's explore what connected property management could look like for your business." }),
      /* @__PURE__ */ jsxs("div", { className: "contact-links", children: [
        /* @__PURE__ */ jsx("a", { href: "tel:+919824004043", children: "+91 98240 04043" }),
        /* @__PURE__ */ jsx("a", { href: "mailto:info@simplifiedmanagement.in", children: "info@simplifiedmanagement.in" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("form", { className: "demo-form reveal reveal-delay-1", onSubmit: handleSubmit, children: [
      /* @__PURE__ */ jsx("h3", { children: isContact ? "Start a conversation" : "Book your personal demo" }),
      /* @__PURE__ */ jsx("p", { children: isContact ? "Tell us about your properties and how we can help." : "A conversation around your properties and priorities." }),
      /* @__PURE__ */ jsxs("div", { className: "form-row", children: [
        /* @__PURE__ */ jsxs("label", { htmlFor: "demo-name", children: [
          "Your name",
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "demo-name",
              name: "name",
              autoComplete: "name",
              placeholder: "Full name",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("label", { htmlFor: "demo-email", children: [
          "Work email",
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "demo-email",
              name: "email",
              type: "email",
              autoComplete: "email",
              placeholder: "you@company.com",
              required: true
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "form-row", children: [
        /* @__PURE__ */ jsxs("label", { htmlFor: "demo-phone", children: [
          "Phone ",
          /* @__PURE__ */ jsx("span", { children: "(optional)" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "demo-phone",
              name: "phone",
              type: "tel",
              autoComplete: "tel",
              placeholder: "Your contact number"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("label", { htmlFor: "demo-portfolio", children: [
          "Portfolio size",
          /* @__PURE__ */ jsx(
            Select,
            {
              ref: portfolioRef,
              id: "demo-portfolio",
              "aria-required": "true",
              className: "site-select",
              classNames: { popup: { root: "site-select-popup" } },
              placeholder: "Select properties",
              value: portfolio,
              onChange: (value) => {
                setPortfolio(value);
                setStatus("");
              },
              options: ["1–10 properties", "11–50 properties", "51–200 properties", "200+ properties"].map((value) => ({ value, label: value }))
            }
          ),
          /* @__PURE__ */ jsx("input", { type: "hidden", name: "portfolio", value: portfolio || "" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("label", { htmlFor: "demo-interest", children: [
        "I'd like to explore",
        /* @__PURE__ */ jsx(
          Select,
          {
            id: "demo-interest",
            className: "site-select",
            classNames: { popup: { root: "site-select-popup" } },
            value: interest,
            onChange: setInterest,
            options: ["The full platform", "Property management", "Channel management", "Partner accounts", "The mobile app", "The AI Assistant"].map((value) => ({ value, label: value }))
          }
        ),
        /* @__PURE__ */ jsx("input", { type: "hidden", name: "interest", value: interest })
      ] }),
      /* @__PURE__ */ jsxs("label", { htmlFor: "demo-message", children: [
        "Anything else? ",
        /* @__PURE__ */ jsx("span", { children: "(optional)" }),
        /* @__PURE__ */ jsx(
          Input.TextArea,
          {
            id: "demo-message",
            name: "message",
            rows: "3",
            defaultValue: context,
            placeholder: "Tell us what you want to simplify."
          }
        )
      ] }),
      /* @__PURE__ */ jsx(
        Button,
        {
          type: "primary",
          className: "button",
          htmlType: "submit",
          loading: submitting,
          children: isContact ? "Send my enquiry" : "Send my demo request"
        }
      ),
      /* @__PURE__ */ jsx("small", { className: "form-note", children: "We'll get back to you within one business day." }),
      /* @__PURE__ */ jsx("p", { className: "form-status", role: "status", children: status })
    ] })
  ] }) });
}
const productScreenshots = [
  {
    id: "demo",
    label: "Demo overview",
    src: "/images/dashboard-overview.png",
    width: 1917,
    height: 876,
    alt: "Simplified Management overview screen with total properties, active reservations, arrivals and departures, pending tasks, incidents, quick actions, revenue and expenses chart, and live activity feed.",
    caption: "Actual product screenshot · demo data"
  },
  {
    id: "properties",
    label: "Property performance",
    src: "/images/properties-overview.png",
    width: 1917,
    height: 865,
    alt: "Simplified Management properties screen showing total properties, average occupancy, top performing and needs attention stats, with property cards for occupancy, revenue and reservations",
    caption: "Actual product screenshot · property performance"
  }
];
function ProductGallery() {
  const [selected, setSelected] = useState(0);
  const [originalSize, setOriginalSize] = useState(false);
  const dialog = useRef(null);
  const screenshot = productScreenshots[selected];
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "product-screenshots",
      className: "product-gallery container",
      "aria-label": "Actual product screenshots",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "gallery-heading reveal", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "A LOOK INSIDE SIMPLIFIED MANAGEMENT" }),
            /* @__PURE__ */ jsx("h2", { children: "Your operation, in focus." })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Explore the actual platform, from your daily overview to the performance of each property." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "gallery-toolbar reveal reveal-delay-1", children: [
          /* @__PURE__ */ jsx("div", { className: "gallery-options", "aria-label": "Choose product screenshot", children: productScreenshots.map((item, index) => /* @__PURE__ */ jsx(
            "button",
            {
              "aria-pressed": selected === index,
              onClick: () => setSelected(index),
              children: item.label
            },
            item.id
          )) }),
          /* @__PURE__ */ jsx(
            "button",
            {
              className: "gallery-expand",
              onClick: () => {
                setOriginalSize(false);
                dialog.current.showModal();
              },
              children: "Expand screenshot"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("figure", { className: "product-screenshot reveal reveal-delay-2", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: screenshot.src,
              alt: screenshot.alt,
              width: screenshot.width,
              height: screenshot.height,
              loading: "lazy",
              className: "fade-swap"
            },
            screenshot.id
          ),
          /* @__PURE__ */ jsx("figcaption", { children: screenshot.caption })
        ] }),
        /* @__PURE__ */ jsxs(
          "dialog",
          {
            ref: dialog,
            className: "screenshot-dialog",
            "aria-labelledby": "screenshot-dialog-title",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "dialog-header", children: [
                /* @__PURE__ */ jsx("h3", { id: "screenshot-dialog-title", children: screenshot.label }),
                /* @__PURE__ */ jsxs("div", { className: "image-view-controls", children: [
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      onClick: () => setOriginalSize(!originalSize),
                      "aria-pressed": originalSize,
                      children: originalSize ? "Fit to screen" : "Original size"
                    }
                  ),
                  /* @__PURE__ */ jsx("a", { href: screenshot.src, download: true, children: "Download PNG" })
                ] }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    onClick: () => dialog.current.close(),
                    "aria-label": "Close screenshot",
                    children: /* @__PURE__ */ jsx(Icon, { name: "close" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsx(
                "div",
                {
                  className: `dialog-image-scroll ${originalSize ? "dialog-image-scroll--original" : ""}`,
                  children: /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: screenshot.src,
                      alt: screenshot.alt,
                      width: screenshot.width,
                      height: screenshot.height
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxs("p", { children: [
                screenshot.caption,
                " · ",
                screenshot.width,
                " × ",
                screenshot.height,
                " pixels"
              ] })
            ]
          }
        )
      ]
    }
  );
}
const pricingTitle = "Two plans. Pick the one that fits your property.";
const pricingDescription = "Owners pay per listing. Hotels pay a platform fee plus a rate per room.";
const plans = [
  {
    name: "Owners",
    description: "Villas, homestays, flats and Airbnb listings",
    rates: [
      { label: "1 to 10 listings", amount: "₹799", unit: "per listing / month" },
      { label: "11 or more listings", amount: "₹499", unit: "per listing / month" }
    ],
    features: ["One listing is one bookable unit", "Unlimited channels per listing", "Cross-channel calendar sync", "Unified booking management", "Partner accounts & split payouts"]
  },
  {
    name: "Hotels",
    description: "One property with many rooms",
    rates: [
      { label: "1 to 15 rooms", amount: "₹1,000", unit: "platform fee / month" },
      { label: "16 or more rooms", amount: "₹3,000", unit: "platform fee / month" }
    ],
    features: ["Plus ₹100 per room / month", "Every room type in one dashboard", "Unlimited channels", "Rate and availability sync per room type", "Housekeeping & task routing", "Reports & insights"]
  }
];
const pricingNotes = ["All prices include 18% GST", "First 2 months free", "Pay monthly, or yearly and save 15%"];
const pricingFaqs = [
  { question: "How much does Simplified Management cost?", answer: "Owners pay ₹799 per listing per month for 1 to 10 listings, and ₹499 per listing per month from 11 listings up. Hotels pay a ₹1,000 monthly platform fee for 1 to 15 rooms, or ₹3,000 for 16 or more rooms, plus ₹100 per room per month. All prices include 18% GST, the first 2 months are free, and yearly billing saves 15%." },
  { question: "What counts as a listing?", answer: "One bookable unit. A whole villa booked as one unit is one listing. A guesthouse that sells 12 rooms separately is 12 listings. Channels are unlimited, and there are no per-booking fees." },
  { question: "Which plan is right for me?", answer: "If you own or manage villas, homestays, flats or Airbnb units, you're on the Owners plan and pay per listing. If you run one property with many rooms, you're on the Hotels plan and pay a platform fee plus a per-room rate." },
  { question: "Which channels do you connect to?", answer: "Airbnb, Booking.com, Agoda, Expedia, Vrbo, MakeMyTrip and Goibibo are supported today, with unlimited channels included on every plan." },
  { question: "How does availability sync across channels?", answer: "When a booking comes in on any connected channel, your calendar updates everywhere else automatically, so you never risk a double-booking across platforms." },
  { question: "Can I manage partners and split payouts?", answer: "Yes. You can give partner accounts visibility into their own properties and set up automatic split payouts, so everyone sees their share without manual calculations." }
];
function Pricing({ showIntro = true }) {
  return /* @__PURE__ */ jsxs("section", { id: "pricing", className: "section container pricing-section", children: [
    showIntro && /* @__PURE__ */ jsxs("div", { className: "section-intro reveal", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "PRICING" }),
        /* @__PURE__ */ jsx("h2", { children: pricingTitle })
      ] }),
      /* @__PURE__ */ jsx("p", { children: pricingDescription })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "pricing-grid pricing-grid--two", children: plans.map((plan, index) => /* @__PURE__ */ jsxs("article", { className: `reveal reveal-delay-${index + 1}`, children: [
      /* @__PURE__ */ jsx("h3", { children: plan.name }),
      /* @__PURE__ */ jsx("p", { children: plan.description }),
      /* @__PURE__ */ jsx("div", { className: "pricing-rates", children: plan.rates.map((rate) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { children: rate.label }),
        /* @__PURE__ */ jsx("strong", { children: rate.amount }),
        /* @__PURE__ */ jsx("span", { children: rate.unit })
      ] }, rate.label)) }),
      /* @__PURE__ */ jsx("ul", { children: plan.features.map((feature) => /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx(Icon, { name: "check", size: 17 }),
        feature
      ] }, feature)) }),
      /* @__PURE__ */ jsx(Button, { type: "primary", className: "button", href: "/demo", children: "Book a demo" })
    ] }, plan.name)) }),
    /* @__PURE__ */ jsx("div", { className: "pricing-notes", children: pricingNotes.map((note) => /* @__PURE__ */ jsxs("p", { children: [
      /* @__PURE__ */ jsx(Icon, { name: "check", size: 17 }),
      note
    ] }, note)) })
  ] });
}
const TEXT_SETS = [
  [
    { text: "A little intelligence.", blueFrom: 9 },
    { text: "Right where" },
    { text: "you work." }
  ],
  [
    { text: "One dashboard." },
    { text: "Every channel." },
    { text: "Zero chaos." }
  ],
  [
    { text: "Every booking." },
    { text: "Every channel." },
    { text: "One place." }
  ],
  [
    { text: "Less switching." },
    { text: "More managing." },
    { text: "More time." }
  ],
  [
    { text: "Happy guests." },
    { text: "Smooth checkouts." },
    { text: "Every time." }
  ],
  [
    { text: "Live data." },
    { text: "Smart answers." },
    { text: "Right now." }
  ],
  [
    { text: "Every listing." },
    { text: "One clear" },
    { text: "view." }
  ]
];
const SPEED = 80;
const ERASE = 32;
const LINE_PAUSE = 600;
const HOLD = 5e3;
const NEXT_PAUSE = 400;
function useTypewriter(triggered) {
  const [anim, setAnim] = useState({ setIdx: 0, phase: "typing", lineIdx: 0, chars: 0 });
  const timer = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    if (!triggered || started.current) return;
    started.current = true;
    function run(setIdx, phase, lineIdx, chars) {
      const lines = TEXT_SETS[setIdx];
      if (phase === "typing") {
        const line = lines[lineIdx];
        if (!line) {
          const last = lines.length - 1;
          setAnim({ setIdx, phase: "holding", lineIdx: last, chars: lines[last].text.length });
          timer.current = setTimeout(() => run(setIdx, "erasing", last, lines[last].text.length), HOLD);
          return;
        }
        if (chars < line.text.length) {
          const next = chars + 1;
          setAnim({ setIdx, phase: "typing", lineIdx, chars: next });
          timer.current = setTimeout(() => run(setIdx, "typing", lineIdx, next), SPEED);
        } else {
          timer.current = setTimeout(() => run(setIdx, "typing", lineIdx + 1, 0), LINE_PAUSE);
        }
      } else if (phase === "erasing") {
        if (chars > 0) {
          const next = chars - 1;
          setAnim({ setIdx, phase: "erasing", lineIdx, chars: next });
          timer.current = setTimeout(() => run(setIdx, "erasing", lineIdx, next), ERASE);
        } else if (lineIdx > 0) {
          const prevLen = lines[lineIdx - 1].text.length;
          setAnim({ setIdx, phase: "erasing", lineIdx: lineIdx - 1, chars: prevLen });
          timer.current = setTimeout(() => run(setIdx, "erasing", lineIdx - 1, prevLen), ERASE);
        } else {
          const nextSet = (setIdx + 1) % TEXT_SETS.length;
          setAnim({ setIdx: nextSet, phase: "typing", lineIdx: 0, chars: 0 });
          timer.current = setTimeout(() => run(nextSet, "typing", 0, 0), NEXT_PAUSE);
        }
      }
    }
    run(0, "typing", 0, 0);
    return () => clearTimeout(timer.current);
  }, [triggered]);
  return anim;
}
function AiAssistant() {
  const sectionRef = useRef(null);
  const [triggered, setTriggered] = useState(false);
  const anim = useTypewriter(triggered);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  function renderLines() {
    const lines = TEXT_SETS[anim.setIdx];
    const { phase, lineIdx, chars } = anim;
    const nodes = [];
    for (let i = 0; i < lines.length; i++) {
      if (i > lineIdx) break;
      const line = lines[i];
      const isActive = i === lineIdx;
      const displayCount = isActive ? chars : line.text.length;
      const visible = line.text.slice(0, displayCount);
      const cursor = isActive ? /* @__PURE__ */ jsx("span", { className: "typing-cursor", children: "|" }, "cur") : null;
      let content;
      if (line.blueFrom != null) {
        const plain = visible.slice(0, Math.min(visible.length, line.blueFrom));
        const blue = visible.length > line.blueFrom ? visible.slice(line.blueFrom) : "";
        content = /* @__PURE__ */ jsxs(Fragment, { children: [
          plain,
          blue && /* @__PURE__ */ jsx("span", { children: blue }),
          cursor
        ] });
      } else {
        content = /* @__PURE__ */ jsxs(Fragment, { children: [
          visible,
          cursor
        ] });
      }
      nodes.push(/* @__PURE__ */ jsx("span", { className: "typing-line", children: content }, `${anim.setIdx}-${i}`));
      if (i < lineIdx) nodes.push(/* @__PURE__ */ jsx("br", {}, `br${i}`));
    }
    return nodes;
  }
  return /* @__PURE__ */ jsx("section", { id: "ai-assistant", className: "ai-section", ref: sectionRef, children: /* @__PURE__ */ jsxs("div", { className: "container ai-layout", children: [
    /* @__PURE__ */ jsxs("div", { className: "ai-copy reveal", children: [
      /* @__PURE__ */ jsxs("p", { className: "eyebrow", children: [
        /* @__PURE__ */ jsx(Icon, { name: "sparkles", size: 17 }),
        " AI ASSISTANT"
      ] }),
      /* @__PURE__ */ jsx("h2", { className: "typing-h2", children: renderLines() }),
      /* @__PURE__ */ jsx("p", { children: "Meet the AI Assistant inside Simplified Management. Explore it alongside your property workflows in a personal walkthrough with our team." }),
      /* @__PURE__ */ jsx("div", { className: "ai-divider" }),
      /* @__PURE__ */ jsx("h3", { children: "See what it can do for your operation." }),
      /* @__PURE__ */ jsx("p", { className: "ai-secondary", children: "Bring your everyday questions to the demo. We'll show you the assistant and explain the capabilities available in the platform." }),
      /* @__PURE__ */ jsx(Button, { type: "primary", className: "button ai-demo", href: "/demo", children: "See the AI Assistant in action" }),
      /* @__PURE__ */ jsx("a", { className: "ai-product-link", href: "#product-screenshots", children: "Explore the actual product screens" })
    ] }),
    /* @__PURE__ */ jsxs("figure", { className: "ai-artwork reveal reveal-delay-2", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: "/images/ai-assistant-occupancy.png",
          alt: "Actual Simplified Management AI Assistant panel open over the reservations calendar",
          loading: "lazy",
          width: "1335",
          height: "878"
        }
      ),
      /* @__PURE__ */ jsx("figcaption", { children: "Actual product screenshot · AI Assistant in the reservations view" })
    ] })
  ] }) });
}
const prompts = [
  "What was occupancy last month?",
  "Who is arriving today?",
  "Show every unit by month",
  "Which platform brings in the most bookings?",
  "Compare today's revenue to today's expenses",
  "What can you not answer yet?"
];
function AiAssistantPrompts() {
  return /* @__PURE__ */ jsx("section", { id: "ai-assistant-prompts", className: "section ai-example", children: /* @__PURE__ */ jsxs("div", { className: "container ai-example-layout", children: [
    /* @__PURE__ */ jsxs("div", { className: "ai-example-copy reveal", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "ASK IT ANYTHING" }),
      /* @__PURE__ */ jsx("h2", { children: "One question. A real answer." }),
      /* @__PURE__ */ jsx("p", { children: "Ask it the way you'd ask a colleague. Occupancy, revenue, expenses, arrivals, bookings by channel — the AI Assistant answers from your own portfolio data, right inside the dashboard." }),
      /* @__PURE__ */ jsx("ul", { className: "ai-prompts ai-prompts--light", children: prompts.map((prompt, index) => /* @__PURE__ */ jsxs(
        "li",
        {
          className: `reveal reveal-delay-${Math.min(index + 1, 6)}`,
          children: [
            '"',
            prompt,
            '"'
          ]
        },
        prompt
      )) })
    ] }),
    /* @__PURE__ */ jsxs("figure", { className: "ai-example-artwork reveal reveal-delay-2", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: "/images/ai-assistant-channel-comparison.png",
          alt: "Actual Simplified Management AI Assistant panel open over the reservations calendar, answering 'Which platform brings in the most bookings?' with a channel-by-channel breakdown of bookings, sold nights and net revenue, plus sourcing notes and caveats",
          loading: "lazy",
          width: "1240",
          height: "867"
        }
      ),
      /* @__PURE__ */ jsx("figcaption", { children: "Actual product screenshot · AI Assistant comparing bookings by channel" })
    ] })
  ] }) });
}
function TeamNote() {
  return /* @__PURE__ */ jsx("section", { className: "section container team-note", children: /* @__PURE__ */ jsxs("blockquote", { className: "reveal", children: [
    /* @__PURE__ */ jsx("p", { children: teamNote }),
    /* @__PURE__ */ jsx("cite", { children: "The Simplified Management team · Pune, India" })
  ] }) });
}
function SectionAtmosphere({ children, variant = "blue" }) {
  return /* @__PURE__ */ jsxs("div", { className: `section-atmosphere section-atmosphere--${variant}`, children: [
    /* @__PURE__ */ jsxs("div", { className: "atmosphere-art", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("span", { className: "atmosphere-glow atmosphere-glow--blue" }),
      /* @__PURE__ */ jsx("span", { className: "atmosphere-glow atmosphere-glow--peach" }),
      /* @__PURE__ */ jsxs("div", { className: "atmosphere-orbit", children: [
        /* @__PURE__ */ jsx("span", { className: "atmosphere-icon atmosphere-icon--property", children: /* @__PURE__ */ jsx(Icon, { name: "building", size: 46 }) }),
        /* @__PURE__ */ jsx("span", { className: "atmosphere-icon atmosphere-icon--calendar", children: /* @__PURE__ */ jsx(Icon, { name: "calendar", size: 30 }) }),
        /* @__PURE__ */ jsx("span", { className: "atmosphere-icon atmosphere-icon--link", children: /* @__PURE__ */ jsx(Icon, { name: "link", size: 26 }) }),
        /* @__PURE__ */ jsx("span", { className: "atmosphere-dot" })
      ] })
    ] }),
    children
  ] });
}
function HomePage() {
  return /* @__PURE__ */ jsxs("main", { id: "main", tabIndex: "-1", children: [
    /* @__PURE__ */ jsx(Hero, {}),
    /* @__PURE__ */ jsx(Channels, {}),
    /* @__PURE__ */ jsx(AiAssistant, {}),
    /* @__PURE__ */ jsx(AiAssistantPrompts, {}),
    /* @__PURE__ */ jsx(SectionAtmosphere, { variant: "peach", children: /* @__PURE__ */ jsx(ProductGallery, {}) }),
    /* @__PURE__ */ jsx(Platform, {}),
    /* @__PURE__ */ jsx(Solutions, {}),
    /* @__PURE__ */ jsx(SectionAtmosphere, { children: /* @__PURE__ */ jsx(MobileApp, {}) }),
    /* @__PURE__ */ jsx(GettingStarted, {}),
    /* @__PURE__ */ jsx(SectionAtmosphere, { variant: "peach", children: /* @__PURE__ */ jsx(Pricing, {}) }),
    /* @__PURE__ */ jsx(SectionAtmosphere, { children: /* @__PURE__ */ jsx(FAQ, {}) }),
    /* @__PURE__ */ jsx(TeamNote, {}),
    /* @__PURE__ */ jsx(Contact, {})
  ] });
}
function PageIntro({
  label,
  title,
  description,
  children,
  image,
  imageAlt
}) {
  return /* @__PURE__ */ jsx("section", { className: `page-intro ${image ? "page-intro--split" : ""}`, children: /* @__PURE__ */ jsxs("div", { className: "container page-intro-inner", children: [
    /* @__PURE__ */ jsxs("div", { className: "page-intro-copy", children: [
      /* @__PURE__ */ jsxs("p", { className: "page-breadcrumb", children: [
        /* @__PURE__ */ jsx("a", { href: "/", children: "Home" }),
        /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "/" }),
        label
      ] }),
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: label }),
      /* @__PURE__ */ jsx("h1", { children: title }),
      /* @__PURE__ */ jsx("p", { className: "page-lead", children: description }),
      children && /* @__PURE__ */ jsx("div", { className: "page-intro-actions", children })
    ] }),
    image && /* @__PURE__ */ jsx("figure", { className: "page-intro-image", children: /* @__PURE__ */ jsx("img", { src: image, alt: imageAlt }) })
  ] }) });
}
function PageCta({
  title = "Let's make your next day simpler.",
  description = "Bring your properties, your questions and your current workflow. We'll explore the platform together."
}) {
  return /* @__PURE__ */ jsx("section", { className: "page-cta", children: /* @__PURE__ */ jsxs("div", { className: "container page-cta-inner", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "YOUR PROPERTIES. YOUR PRIORITIES." }),
      /* @__PURE__ */ jsx("h2", { children: title }),
      /* @__PURE__ */ jsx("p", { children: description })
    ] }),
    /* @__PURE__ */ jsx(Button, { type: "primary", className: "button", href: "/demo", children: "Request Demo" })
  ] }) });
}
function ProductPage() {
  return /* @__PURE__ */ jsxs("main", { id: "main", tabIndex: "-1", children: [
    /* @__PURE__ */ jsxs(
      PageIntro,
      {
        label: "Product",
        title: /* @__PURE__ */ jsxs(Fragment, { children: [
          "The whole operation.",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("em", { children: "One clear view." })
        ] }),
        description: "Reservations, calendars, guests, teams and owner accounts. A connected platform for the work behind every stay.",
        children: [
          /* @__PURE__ */ jsx(Button, { type: "primary", className: "button", href: "/demo", children: "See the platform in action" }),
          /* @__PURE__ */ jsx("a", { className: "quiet-link", href: "#product-screenshots", children: "Explore the real screens" })
        ]
      }
    ),
    /* @__PURE__ */ jsxs(
      "nav",
      {
        className: "product-jump-links container",
        "aria-label": "Product sections",
        children: [
          features.map((f) => /* @__PURE__ */ jsx("a", { href: `#${f.id}`, children: f.label }, f.id)),
          /* @__PURE__ */ jsx("a", { href: "#ai-assistant", children: "AI Assistant" })
        ]
      }
    ),
    /* @__PURE__ */ jsx(ProductGallery, {}),
    /* @__PURE__ */ jsx(FeatureShowcase, { productPage: true }),
    /* @__PURE__ */ jsx(AiAssistant, {}),
    /* @__PURE__ */ jsx(MobileApp, {}),
    /* @__PURE__ */ jsx(PageCta, {})
  ] });
}
const segments = [
  {
    id: "vacation-rentals",
    name: "Vacation rentals",
    title: "Every home, part of the bigger picture.",
    description: "Villas and homestays each have their own character. Keep their bookings, calendars and owner accounts connected while your team looks after every stay.",
    points: [
      "Availability across your booking channels",
      "Property-level income and expenses",
      "Cleaning and check-in preparation"
    ],
    focus: "Villas · Homestays · Holiday homes"
  },
  {
    id: "boutique-hotels",
    name: "Boutique hotels",
    title: "An organised front desk. A more personal stay.",
    description: "Keep room inventory, bookings and the day's activity in one place. Your team can follow arrivals, departures and the work that needs attention.",
    points: [
      "Room-type inventory and rate mapping",
      "Guest details and reservation management",
      "Tasks and housekeeping coordination"
    ],
    focus: "Independent hotels · Boutique stays"
  },
  {
    id: "serviced-apartments",
    name: "Serviced apartments",
    title: "Short stays and longer stays, together.",
    description: "Corporate stays and nightly bookings need the same reliable availability picture. Manage your units and keep turnover work connected across locations.",
    points: [
      "A shared calendar for different stay lengths",
      "Revenue visibility for each apartment",
      "Guest information and turnover tasks"
    ],
    focus: "City apartments · Corporate stays"
  },
  {
    id: "property-managers",
    name: "Property managers",
    title: "More owners. Clearer accountability.",
    description: "Run a multi-owner portfolio with property allocations, booking-level earnings and expenses, and clear partner statements. Keep operations in view as your business grows.",
    points: [
      "Owner and partner allocations",
      "Earnings and shared expense splits",
      "Portfolio reporting and team tasks"
    ],
    focus: "Multi-owner portfolios · Growing operators"
  }
];
function SolutionsPage() {
  return /* @__PURE__ */ jsxs("main", { id: "main", tabIndex: "-1", children: [
    /* @__PURE__ */ jsx(
      PageIntro,
      {
        label: "Solutions",
        title: /* @__PURE__ */ jsxs(Fragment, { children: [
          "Built around",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("em", { children: "your kind of stay." })
        ] }),
        description: "A villa portfolio, a boutique hotel or apartments across the city. Find the workflows that fit the way you operate.",
        image: photography.interior,
        imageAlt: "Bright furnished apartment with a comfortable living space",
        children: /* @__PURE__ */ jsx(Button, { type: "primary", href: "/demo", className: "button", children: "Talk about your properties" })
      }
    ),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "container segment-index",
        "aria-label": "Find your property type",
        children: segments.map((s) => /* @__PURE__ */ jsx("a", { href: `#${s.id}`, children: s.name }, s.id))
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "container segment-list", children: segments.map((s, i) => /* @__PURE__ */ jsxs("article", { id: s.id, className: "segment", children: [
      /* @__PURE__ */ jsxs("div", { className: "segment-label", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "0",
          i + 1
        ] }),
        /* @__PURE__ */ jsx("h2", { children: s.name }),
        /* @__PURE__ */ jsx("p", { children: s.focus })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { children: s.title }),
        /* @__PURE__ */ jsx("p", { children: s.description }),
        /* @__PURE__ */ jsx("ul", { children: s.points.map((p) => /* @__PURE__ */ jsx("li", { children: p }, p)) }),
        /* @__PURE__ */ jsx(
          "a",
          {
            className: "quiet-link",
            href: `/demo?interest=${encodeURIComponent(s.name)}`,
            children: "See how it fits your business"
          }
        )
      ] })
    ] }, s.id)) }),
    /* @__PURE__ */ jsx(PageCta, { title: "What does a simpler operation look like for you?" })
  ] });
}
function PricingPage() {
  return /* @__PURE__ */ jsxs("main", { id: "main", tabIndex: "-1", children: [
    /* @__PURE__ */ jsx(PageIntro, { label: "Pricing", title: pricingTitle, description: pricingDescription }),
    /* @__PURE__ */ jsx(Pricing, { showIntro: false }),
    /* @__PURE__ */ jsxs("section", { className: "container section pricing-questions", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "FAQ" }),
      /* @__PURE__ */ jsx("h2", { children: "Questions, answered" }),
      /* @__PURE__ */ jsx("p", { children: "Still unsure? Our team walks you through everything in a live demo tailored to your portfolio." }),
      /* @__PURE__ */ jsx("div", { className: "faq-list", children: pricingFaqs.map((faq) => /* @__PURE__ */ jsxs("details", { children: [
        /* @__PURE__ */ jsxs("summary", { children: [
          faq.question,
          /* @__PURE__ */ jsx("span", { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ jsx("p", { children: faq.answer })
      ] }, faq.question)) })
    ] }),
    /* @__PURE__ */ jsx(PageCta, { title: "Start simplifying your operations", description: "From 10 to 500+ listings, automate OTA distribution and partner payouts, and scale your property business." })
  ] });
}
function IntegrationsPage() {
  return /* @__PURE__ */ jsxs("main", { id: "main", tabIndex: "-1", children: [
    /* @__PURE__ */ jsx(
      PageIntro,
      {
        label: "Integrations",
        title: /* @__PURE__ */ jsxs(Fragment, { children: [
          "Your channels.",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("em", { children: "Working together." })
        ] }),
        description: "Explore the channels listed by Simplified Management. Bring the places your guests book into a conversation about one connected availability calendar.",
        children: /* @__PURE__ */ jsx(Button, { type: "primary", href: "/demo", className: "button", children: "Discuss your channel setup" })
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "container section integration-directory", children: [
      /* @__PURE__ */ jsxs("div", { className: "section-intro", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "INDIAN AND INTERNATIONAL CHANNELS" }),
          /* @__PURE__ */ jsx("h2", { children: "Meet your connections." })
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Confirm the connection method, synchronised fields and setup requirements for your listings with our team." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "integration-grid", children: channels.map((c) => /* @__PURE__ */ jsxs("article", { children: [
        /* @__PURE__ */ jsx("div", { className: "integration-logo", children: /* @__PURE__ */ jsx("img", { src: c.logo, alt: c.name, loading: "lazy" }) }),
        /* @__PURE__ */ jsx("h3", { children: c.name }),
        /* @__PURE__ */ jsx("p", { children: c.description }),
        /* @__PURE__ */ jsx(
          "a",
          {
            className: "quiet-link",
            href: `/demo?channel=${encodeURIComponent(c.name)}`,
            children: "Ask about this connection"
          }
        )
      ] }, c.name)) }),
      /* @__PURE__ */ jsx("p", { className: "brand-note", children: "Channel logos belong to their respective owners. Their display identifies the channels listed by Simplified Management and does not imply endorsement." })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "connection-process", children: /* @__PURE__ */ jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "FROM SETUP TO YOUR DAILY WORKFLOW" }),
      /* @__PURE__ */ jsx("h2", { children: "Three steps to a connected calendar." }),
      /* @__PURE__ */ jsxs("ol", { className: "connection-steps", children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { children: "01" }),
          /* @__PURE__ */ jsx("h3", { children: "Connect your channels" }),
          /* @__PURE__ */ jsx("p", { children: "Identify the channels you use and confirm the available connection method for each one." })
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { children: "02" }),
          /* @__PURE__ */ jsx("h3", { children: "Map rooms and rates" }),
          /* @__PURE__ */ jsx("p", { children: "Match listings, properties, room inventory and rate plans so updates reach the right place." })
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { children: "03" }),
          /* @__PURE__ */ jsx("h3", { children: "Verify your workflow" }),
          /* @__PURE__ */ jsx("p", { children: "Review how bookings, changes and cancellations appear, then agree on the checks your team will follow." })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "container section pricing-questions", children: [
      /* @__PURE__ */ jsx("h2", { children: "Connection questions." }),
      /* @__PURE__ */ jsxs("div", { className: "faq-list", children: [
        /* @__PURE__ */ jsxs("details", { children: [
          /* @__PURE__ */ jsxs("summary", { children: [
            "Can I connect my existing listings?",
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Bring your channel accounts and listings to your demo. The team will confirm compatibility and what is needed to map and connect them." })
        ] }),
        /* @__PURE__ */ jsxs("details", { children: [
          /* @__PURE__ */ jsxs("summary", { children: [
            "What synchronises between channels?",
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Discuss availability, rates and reservation updates for each channel. The exact fields and update behaviour depend on the connection and configuration." })
        ] }),
        /* @__PURE__ */ jsxs("details", { children: [
          /* @__PURE__ */ jsxs("summary", { children: [
            "What if I use another channel?",
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Tell the team which channel you need. They can confirm whether it is supported and explain the available options." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(PageCta, { title: "Bring your channel list. We'll take it from there." })
  ] });
}
const articles = [
  {
    "readTime": "5 min read",
    "summary": "New central and state homestay support asks owners to prove occupancy and compliance on paper. Sanket Modi says start the records first.",
    "category": "Operations",
    "slug": "homestay-owners-need-records-before-subsidies",
    "sourceUrl": "https://hospitalitytechedition.com/opinion/homestay-owners-need-records-before-subsidies/",
    "sections": [
      {
        "paragraphs": [
          "By Sanket Modi, Managing Director, Simplified Management.",
          "On 29 November the Ministry of Tourism, through the Press Information Bureau, published a long backgrounder on rural tourism in India. For anyone running a homestay, the useful part is the support now on offer, and most of it asks the owner to prove something on paper. My position is that homestay owners should set up their guest and booking records before they apply for any of this money, and keep them the same way every day after."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "By Sanket Modi, Managing Director, Simplified Management."
          },
          {
            "type": "paragraph",
            "text": "On 29 November the Ministry of Tourism, through the Press Information Bureau, published a long backgrounder on rural tourism in India. For anyone running a homestay, the useful part is the support now on offer, and most of it asks the owner to prove something on paper. My position is that homestay owners should set up their guest and booking records before they apply for any of this money, and keep them the same way every day after."
          }
        ],
        "title": ""
      },
      {
        "paragraphs": [
          "Under the Dharti Aaba Janjatiya Gram Utkarsh Abhiyan, launched in 2025-26 as a sub-scheme of Swadesh Darshan, the government is targeting 1,000 tribal homestays. The scheme provides up to ₹5 lakh for constructing two new rooms per household and ₹3 lakh for renovating existing rooms. According to the backgrounder, projects costing ₹24.53 crore had been approved across eight States and Union Territories as on 29 September 2026.",
          "The Union Budget 2025-26 created a separate category for homestays under the Pradhan Mantri MUDRA Yojana. The ministry's Guide to MUDRA Loans for Homestays, launched in September 2025, takes owners through eligibility, documentation and loan applications on the Jan Samarth Portal.",
          `State schemes add their own terms. The backgrounder says Madhya Pradesh's Gram Stay scheme, revised in 2026, covers homestays set up by registered cooperative societies or self-help groups, "with one-time support for marketing and incentives on reaching minimum occupancy." Delhi gives registered B&B establishments residential utility and tax rates.`
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Under the Dharti Aaba Janjatiya Gram Utkarsh Abhiyan, launched in 2025-26 as a sub-scheme of Swadesh Darshan, the government is targeting 1,000 tribal homestays. The scheme provides up to ₹5 lakh for constructing two new rooms per household and ₹3 lakh for renovating existing rooms. According to the backgrounder, projects costing ₹24.53 crore had been approved across eight States and Union Territories as on 29 September 2026."
          },
          {
            "type": "paragraph",
            "text": "The Union Budget 2025-26 created a separate category for homestays under the Pradhan Mantri MUDRA Yojana. The ministry's Guide to MUDRA Loans for Homestays, launched in September 2025, takes owners through eligibility, documentation and loan applications on the Jan Samarth Portal."
          },
          {
            "type": "paragraph",
            "text": `State schemes add their own terms. The backgrounder says Madhya Pradesh's Gram Stay scheme, revised in 2026, covers homestays set up by registered cooperative societies or self-help groups, "with one-time support for marketing and incentives on reaching minimum occupancy." Delhi gives registered B&B establishments residential utility and tax rates.`
          }
        ],
        "title": "What the backgrounder puts on the table"
      },
      {
        "paragraphs": [
          "An incentive paid on reaching minimum occupancy needs proof of occupancy, which means a dated record of who stayed and for how many nights. A MUDRA application is built around documentation, and the documents a homestay can produce most easily are the ones it generates itself: bills, bookings and payments received. Delhi's utility and tax rates apply to registered establishments, so they start with a registration the owner can keep current.",
          "The operating rules carry their own records. NITI Aayog's 2025 report, Rethinking Homestays: Navigating Policy Pathways, sets out the compliances states require once a homestay is running. Uttarakhand, Uttar Pradesh, Kerala and Goa each list a register entry for visitors and Form C for foreign tourists. Goa adds a numbered bill book. These are standing duties for a registered property, and they are far easier to keep from the first guest than to rebuild in the week before an inspection or a renewal."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "An incentive paid on reaching minimum occupancy needs proof of occupancy, which means a dated record of who stayed and for how many nights. A MUDRA application is built around documentation, and the documents a homestay can produce most easily are the ones it generates itself: bills, bookings and payments received. Delhi's utility and tax rates apply to registered establishments, so they start with a registration the owner can keep current."
          },
          {
            "type": "paragraph",
            "text": "The operating rules carry their own records. NITI Aayog's 2025 report, Rethinking Homestays: Navigating Policy Pathways, sets out the compliances states require once a homestay is running. Uttarakhand, Uttar Pradesh, Kerala and Goa each list a register entry for visitors and Form C for foreign tourists. Goa adds a numbered bill book. These are standing duties for a registered property, and they are far easier to keep from the first guest than to rebuild in the week before an inspection or a renewal."
          }
        ],
        "title": "The money follows the paperwork"
      },
      {
        "paragraphs": [
          `The best objection comes from owners and from the same NITI Aayog report. A family running two rooms has little spare time, and the report says the system already weighs on them: "Disparities in regulatory requirements to officially register and operate a homestay and a lack of clarity regarding these requirements between various stakeholder groups present a significant hurdle to the sector's growth." On that reading, telling owners to keep better records adds to a load the states made too heavy, and the fix belongs with regulators.`,
          "I agree that the fix for registration sits with the states, and the report's stated aim is a framework that states can adopt to harmonise their rules. An owner cannot wait for that. The parts of the process an owner controls are the visitor register, the bills and the booking list, and those are the parts every scheme above leans on. Keeping them well makes the existing duties cheaper to meet, because the evidence for a loan, a renewal or an occupancy incentive is already there when someone asks for it."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": `The best objection comes from owners and from the same NITI Aayog report. A family running two rooms has little spare time, and the report says the system already weighs on them: "Disparities in regulatory requirements to officially register and operate a homestay and a lack of clarity regarding these requirements between various stakeholder groups present a significant hurdle to the sector's growth." On that reading, telling owners to keep better records adds to a load the states made too heavy, and the fix belongs with regulators.`
          },
          {
            "type": "paragraph",
            "text": "I agree that the fix for registration sits with the states, and the report's stated aim is a framework that states can adopt to harmonise their rules. An owner cannot wait for that. The parts of the process an owner controls are the visitor register, the bills and the booking list, and those are the parts every scheme above leans on. Keeping them well makes the existing duties cheaper to meet, because the evidence for a loan, a renewal or an occupancy incentive is already there when someone asks for it."
          }
        ],
        "title": "The strongest case against"
      },
      {
        "paragraphs": [
          "For a small property the standard is modest. Keep one list of every booking with the guest's name, the dates, the number of guests, the site or person the booking came through, and the amount agreed. Issue one numbered bill for every stay and match it to that list. Keep the visitor register the way your state asks and file Form C for foreign guests. Total the nights sold at the end of each month, so an occupancy figure can come from the property's own books when a scheme asks for one.",
          "Owners who sell through more than one booking site, which I have argued for in this column, need the single list most, because each site holds only its own bookings. The same list is what makes a repeat guest list possible, and it is the base for pricing busy dates by a written rule."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "For a small property the standard is modest. Keep one list of every booking with the guest's name, the dates, the number of guests, the site or person the booking came through, and the amount agreed. Issue one numbered bill for every stay and match it to that list. Keep the visitor register the way your state asks and file Form C for foreign guests. Total the nights sold at the end of each month, so an occupancy figure can come from the property's own books when a scheme asks for one."
          },
          {
            "type": "paragraph",
            "text": "Owners who sell through more than one booking site, which I have argued for in this column, need the single list most, because each site holds only its own bookings. The same list is what makes a repeat guest list possible, and it is the base for pricing busy dates by a written rule."
          }
        ],
        "title": "What a usable record looks like"
      },
      {
        "paragraphs": [
          "Some of the rooms funded under the tribal homestay scheme will be new homestays, run by people hosting for the first time. The ministry's Paryatan Mitra and Paryatan Didi initiative, which trains women and youth for work that includes homestay operations, had trained around 4,382 candidates by March 2026, according to the backgrounder. A first-time host forms habits in the first season. A booking list and a bill book started on the first night cost a few minutes a day. Started on the day a loan officer or a tourism department asks for them, they cost weeks of rebuilding from phone messages.",
          "So my advice to any owner applying under these schemes is to open the booking list and the numbered bill book before filling in the application form.",
          "Source: Ministry of Tourism, Rural Tourism in India backgrounder (Press Information Bureau, 29 November 2026); NITI Aayog, Rethinking Homestays: Navigating Policy Pathways (2025)",
          "This column first appeared on HospitalityTech Edition: https://hospitalitytechedition.com/opinion/homestay-owners-need-records-before-subsidies/"
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Some of the rooms funded under the tribal homestay scheme will be new homestays, run by people hosting for the first time. The ministry's Paryatan Mitra and Paryatan Didi initiative, which trains women and youth for work that includes homestay operations, had trained around 4,382 candidates by March 2026, according to the backgrounder. A first-time host forms habits in the first season. A booking list and a bill book started on the first night cost a few minutes a day. Started on the day a loan officer or a tourism department asks for them, they cost weeks of rebuilding from phone messages."
          },
          {
            "type": "paragraph",
            "text": "So my advice to any owner applying under these schemes is to open the booking list and the numbered bill book before filling in the application form."
          },
          {
            "type": "paragraph",
            "text": "Source: Ministry of Tourism, Rural Tourism in India backgrounder (Press Information Bureau, 29 November 2026); NITI Aayog, Rethinking Homestays: Navigating Policy Pathways (2025)"
          },
          {
            "type": "paragraph",
            "text": "This column first appeared on HospitalityTech Edition: https://hospitalitytechedition.com/opinion/homestay-owners-need-records-before-subsidies/"
          }
        ],
        "title": "Why this matters this winter"
      }
    ],
    "title": "Homestay Owners Need Records Before They Need Subsidies",
    "date": "2 December 2026"
  },
  {
    "readTime": "5 min read",
    "summary": "Hotel rates in India rose faster than occupancy last quarter. Small properties should set busy-date prices months ahead, from their own booking records.",
    "category": "Distribution",
    "slug": "small-properties-should-price-busy-dates-by-written-rule",
    "sourceUrl": "https://hospitalitytechedition.com/opinion/small-properties-should-price-busy-dates-by-written-rule/",
    "sections": [
      {
        "paragraphs": [
          "By Sanket Modi, Managing Director, Simplified Management.",
          `India's listed hotel companies filed their July to September results this month, and the figures on price point one way. In its investor presentation filed with the stock exchanges on 21 November, EIH Associated Hotels cites HVS Anarock data showing industry occupancy up 1 to 3% on a year earlier, while the average room rate rose 8 to 10% to between ₹8,300 and ₹8,500 a night. The company's management adds: "We continue to observe year-on-year increase in average rates across all regions."`,
          'Apeejay Surrendra Park Hotels reported 94% occupancy for the same quarter in its presentation filed on 17 November. Its managing director, Vijay Dewan, said: "In Q2 FY27, we have delivered double-digit operating EBITDA growth of 11 % supported by 94% occupancy, among the highest in India, and with continued leadership in RevPAR in the upper-upscale segment."',
          "These are large hotels in big cities, and I would not carry their numbers over to a six room homestay in Coorg or a villa in Goa. The method carries over. The groups that are lifting their rates decide prices by date, from their own data, well before a guest calls.",
          "My view is that every small property should do the same at its own scale: write down its prices for busy dates months ahead, set them from its own booking history, and use the same price everywhere it sells."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "By Sanket Modi, Managing Director, Simplified Management."
          },
          {
            "type": "paragraph",
            "text": `India's listed hotel companies filed their July to September results this month, and the figures on price point one way. In its investor presentation filed with the stock exchanges on 21 November, EIH Associated Hotels cites HVS Anarock data showing industry occupancy up 1 to 3% on a year earlier, while the average room rate rose 8 to 10% to between ₹8,300 and ₹8,500 a night. The company's management adds: "We continue to observe year-on-year increase in average rates across all regions."`
          },
          {
            "type": "paragraph",
            "text": 'Apeejay Surrendra Park Hotels reported 94% occupancy for the same quarter in its presentation filed on 17 November. Its managing director, Vijay Dewan, said: "In Q2 FY27, we have delivered double-digit operating EBITDA growth of 11 % supported by 94% occupancy, among the highest in India, and with continued leadership in RevPAR in the upper-upscale segment."'
          },
          {
            "type": "paragraph",
            "text": "These are large hotels in big cities, and I would not carry their numbers over to a six room homestay in Coorg or a villa in Goa. The method carries over. The groups that are lifting their rates decide prices by date, from their own data, well before a guest calls."
          },
          {
            "type": "paragraph",
            "text": "My view is that every small property should do the same at its own scale: write down its prices for busy dates months ahead, set them from its own booking history, and use the same price everywhere it sells."
          }
        ],
        "title": ""
      },
      {
        "paragraphs": [
          "The strongest argument against this deserves a fair hearing. A small property lives on goodwill. A family that comes back every December remembers what it paid last year, and a sharp rise on a festival weekend can read as greed. A guest who sees one rate on a booking site and hears another on the phone stops trusting both. The homestay down the road may hold its rate and take the booking.",
          "I agree that guests remember prices, and that is the reason to plan them. A rise that is set in advance, applied the same way on every channel and limited to the dates where demand is clear is easy to explain. A loyal family can be given last year's rate as a written rule of its own. The price that damages trust is the one invented on the spot, when the owner hears that a wedding is in town and quotes whatever feels right that morning.",
          "Guests and regulators are also asking for prices that hold up. This site reported that UK pricing rules put hotel resort fees and restaurant charges in the total price, and a RateGain audit found that 57% of the European luxury hotels it checked hide the total price on their own sites. Those rules apply in Britain and Europe, and India has its own. Both point toward one full price, shown early."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The strongest argument against this deserves a fair hearing. A small property lives on goodwill. A family that comes back every December remembers what it paid last year, and a sharp rise on a festival weekend can read as greed. A guest who sees one rate on a booking site and hears another on the phone stops trusting both. The homestay down the road may hold its rate and take the booking."
          },
          {
            "type": "paragraph",
            "text": "I agree that guests remember prices, and that is the reason to plan them. A rise that is set in advance, applied the same way on every channel and limited to the dates where demand is clear is easy to explain. A loyal family can be given last year's rate as a written rule of its own. The price that damages trust is the one invented on the spot, when the owner hears that a wedding is in town and quotes whatever feels right that morning."
          },
          {
            "type": "paragraph",
            "text": "Guests and regulators are also asking for prices that hold up. This site reported that UK pricing rules put hotel resort fees and restaurant charges in the total price, and a RateGain audit found that 57% of the European luxury hotels it checked hide the total price on their own sites. Those rules apply in Britain and Europe, and India has its own. Both point toward one full price, shown early."
          }
        ],
        "title": "The case for keeping one price"
      },
      {
        "paragraphs": [
          "Large chains buy software for this. This site reported that B&B Hotels selected Duetto for revenue management across more than 930 hotels. A property with six rooms can start with a notebook or a spreadsheet and an hour a week."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Large chains buy software for this. This site reported that B&B Hotels selected Duetto for revenue management across more than 930 hotels. A property with six rooms can start with a notebook or a spreadsheet and an hour a week."
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Mark the dates that matter for your town: long weekends, the run from Diwali to New Year, local festivals, school holidays in the cities your guests come from, and the wedding dates families in your area have fixed.",
              "Look at last year's bookings for those dates. Note how early each one filled and at what price.",
              "Set three or four rate levels, such as a quiet weekday, a weekend, a peak date and an event date, and write down which dates get which level.",
              "Set a floor for quiet weekdays: the lowest rate you will accept, so a slow Tuesday does not push the price below your costs.",
              "Load the same rates on every booking site and on the list your caretaker quotes from, with taxes included in the price you show.",
              "Review the plan once a week. Move a date up a level only when bookings for it are coming in faster than they did last year."
            ]
          }
        ],
        "title": "What a written price plan looks like"
      },
      {
        "paragraphs": [
          "EIH Associated Hotels' management expects demand to stay strong through FY27, supported by meetings and events travel and an expected revival in foreign tourists. The same presentation notes that domestic air traffic fell about 6% on a year earlier in the quarter, citing DGCA data, which it puts down to rising aviation fuel prices, capacity limits and regional pressures.",
          "I read that as a reason for properties within driving distance of the big cities to watch their own enquiries closely this winter. A family that skips a flight may still take a long weekend by road. A property with its prices already written down can answer each enquiry in a minute, at a rate it chose with a clear head.",
          "If I ran a small property this week, I would open the calendar for December to February, mark every date that sold out last year, and write a rate next to each one before the first wedding enquiry of the season comes in.",
          "Source: EIH Associated Hotels, Q2 FY27 investor presentation (BSE filing, 21 November 2026); Apeejay Surrendra Park Hotels, Q2 FY27 investor presentation (17 November 2026)",
          "This column first appeared on HospitalityTech Edition: https://hospitalitytechedition.com/opinion/small-properties-should-price-busy-dates-by-written-rule/"
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "EIH Associated Hotels' management expects demand to stay strong through FY27, supported by meetings and events travel and an expected revival in foreign tourists. The same presentation notes that domestic air traffic fell about 6% on a year earlier in the quarter, citing DGCA data, which it puts down to rising aviation fuel prices, capacity limits and regional pressures."
          },
          {
            "type": "paragraph",
            "text": "I read that as a reason for properties within driving distance of the big cities to watch their own enquiries closely this winter. A family that skips a flight may still take a long weekend by road. A property with its prices already written down can answer each enquiry in a minute, at a rate it chose with a clear head."
          },
          {
            "type": "paragraph",
            "text": "If I ran a small property this week, I would open the calendar for December to February, mark every date that sold out last year, and write a rate next to each one before the first wedding enquiry of the season comes in."
          },
          {
            "type": "paragraph",
            "text": "Source: EIH Associated Hotels, Q2 FY27 investor presentation (BSE filing, 21 November 2026); Apeejay Surrendra Park Hotels, Q2 FY27 investor presentation (17 November 2026)"
          },
          {
            "type": "paragraph",
            "text": "This column first appeared on HospitalityTech Edition: https://hospitalitytechedition.com/opinion/small-properties-should-price-busy-dates-by-written-rule/"
          }
        ],
        "title": "Why this season"
      }
    ],
    "title": "Small Properties Should Price Busy Dates by Written Rule",
    "date": "25 November 2026"
  },
  {
    "readTime": "4 min read",
    "summary": "EaseMyTrip reports a repeat booking rate above 90%. Sanket Modi says small hotels and homestays should earn the second stay from their own guest records.",
    "category": "Distribution",
    "slug": "small-properties-need-their-own-repeat-guest-list",
    "sourceUrl": "https://hospitalitytechedition.com/opinion/small-properties-need-their-own-repeat-guest-list/",
    "sections": [
      {
        "paragraphs": [
          "By Sanket Modi, Managing Director, Simplified Management.",
          "EaseMyTrip's results for the July to September quarter, filed with the stock exchanges on 14 November, put a number on something small property owners in India see every season. The company says hotel segment bookings rose to 7.9 lakh from 4.2 lakh a year earlier, growth of 87.5%, and that Hotels and Packages revenue rose 188.8% to ₹92 crore.",
          `The line I keep returning to comes from the company's co-founder and chief executive, Rikant Pittie: "With a customer repeat booking rate exceeding 90%, we have an established base of loyal customers."`,
          "That is a strong position for a travel platform. It also tells hotel and homestay owners where a returning guest's habit sits today. If a family that stays in a Shimla cottage this December wants to come back next year, the natural place for them to start is the app they used the first time.",
          "My view is that every small property should keep its own list of past guests and earn a share of their next stay directly, within the rules of the sites it sells on."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "By Sanket Modi, Managing Director, Simplified Management."
          },
          {
            "type": "paragraph",
            "text": "EaseMyTrip's results for the July to September quarter, filed with the stock exchanges on 14 November, put a number on something small property owners in India see every season. The company says hotel segment bookings rose to 7.9 lakh from 4.2 lakh a year earlier, growth of 87.5%, and that Hotels and Packages revenue rose 188.8% to ₹92 crore."
          },
          {
            "type": "paragraph",
            "text": `The line I keep returning to comes from the company's co-founder and chief executive, Rikant Pittie: "With a customer repeat booking rate exceeding 90%, we have an established base of loyal customers."`
          },
          {
            "type": "paragraph",
            "text": "That is a strong position for a travel platform. It also tells hotel and homestay owners where a returning guest's habit sits today. If a family that stays in a Shimla cottage this December wants to come back next year, the natural place for them to start is the app they used the first time."
          },
          {
            "type": "paragraph",
            "text": "My view is that every small property should keep its own list of past guests and earn a share of their next stay directly, within the rules of the sites it sells on."
          }
        ],
        "title": ""
      },
      {
        "paragraphs": [
          "The strongest argument against this is a fair one. The booking site found the guest, paid for the marketing and handled the payment. An owner with four rooms and two staff has no time for email campaigns, and a property that pushes guests off a platform can break its contract and lose its place in search results.",
          "I agree with most of that. Booking sites are how strangers find a small property, and I would never ask an owner to drop one or to steer a guest away in the middle of a booking. Read each site's terms on guest contact before you do anything with guest details, and follow them.",
          "The argument runs out at the second stay. That booking comes from the stay itself, from the room, the breakfast and the caretaker who arranged a cab at five in the morning. The property earned that guest's trust, and it should keep a record of it."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The strongest argument against this is a fair one. The booking site found the guest, paid for the marketing and handled the payment. An owner with four rooms and two staff has no time for email campaigns, and a property that pushes guests off a platform can break its contract and lose its place in search results."
          },
          {
            "type": "paragraph",
            "text": "I agree with most of that. Booking sites are how strangers find a small property, and I would never ask an owner to drop one or to steer a guest away in the middle of a booking. Read each site's terms on guest contact before you do anything with guest details, and follow them."
          },
          {
            "type": "paragraph",
            "text": "The argument runs out at the second stay. That booking comes from the stay itself, from the room, the breakfast and the caretaker who arranged a cab at five in the morning. The property earned that guest's trust, and it should keep a record of it."
          }
        ],
        "title": "The case for leaving it to the platforms"
      },
      {
        "paragraphs": [
          "That record is also getting thinner. This site reported in October that Booking.com stops sending guest phone numbers to hotel systems, according to Mews and Smoobu, which leaves an owner with no number for pre-arrival messages on those bookings. Asking the guest at check-in, with their consent, is the simplest way to keep that number.",
          "Some guests already prefer to book with the property itself. A TravelBoom survey of 500 leisure travellers, fielded in October, found that OTA share of leisure bookings fell to 32.8% while hotel websites held at 18%. The survey was not run in India, and I would not carry its figures over. They do show that a steady share of travellers will book on a hotel's own site when one is there."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "That record is also getting thinner. This site reported in October that Booking.com stops sending guest phone numbers to hotel systems, according to Mews and Smoobu, which leaves an owner with no number for pre-arrival messages on those bookings. Asking the guest at check-in, with their consent, is the simplest way to keep that number."
          },
          {
            "type": "paragraph",
            "text": "Some guests already prefer to book with the property itself. A TravelBoom survey of 500 leisure travellers, fielded in October, found that OTA share of leisure bookings fell to 32.8% while hotel websites held at 18%. The survey was not run in India, and I would not carry its figures over. They do show that a steady share of travellers will book on a hotel's own site when one is there."
          }
        ],
        "title": "Guest details are getting harder to keep"
      },
      {
        "paragraphs": [
          "A small team can build one by writing down the same few details the same way for every stay."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "A small team can build one by writing down the same few details the same way for every stay."
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "At check-in, ask for a phone number and email address, and ask whether the guest is happy to hear from you about future stays. Write down the answer.",
              "Note why they came: a wedding in town, a school holiday, a work trip, a temple visit. The reason tells you when they are likely to travel again.",
              "Note which site they booked on and what they paid, so you can compare the cost of a direct booking with the commission on the same stay.",
              "Reply to their review, good or bad. Shiji's benchmark found that hotels reply to reviews in 3.1 days across the hotels it tracked, and a small property can match that pace."
            ]
          }
        ],
        "title": "What a repeat guest list looks like at a small property"
      },
      {
        "paragraphs": [
          "A returning guest who books directly saves the owner the commission on that stay. For a property that fills its busy weekends through booking sites, that saving on even a handful of repeat stays a year adds up, and it comes from guests who already know the place.",
          "The second gain matters more to me. An owner with a list of past guests can fill a quiet weekday in the monsoon with a message to the families who came last year and said yes to hearing from them.",
          "If I ran a small property, I would start with the December bookings already in the calendar. Ask each of those guests for a number and their permission at check-in, note why they came, and send them one message with a direct booking link before the same season next year.",
          "Source: EaseMyTrip, Q2 FY27 media release (BSE filing, 14 November 2026)",
          "This column first appeared on HospitalityTech Edition: https://hospitalitytechedition.com/opinion/small-properties-need-their-own-repeat-guest-list/"
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "A returning guest who books directly saves the owner the commission on that stay. For a property that fills its busy weekends through booking sites, that saving on even a handful of repeat stays a year adds up, and it comes from guests who already know the place."
          },
          {
            "type": "paragraph",
            "text": "The second gain matters more to me. An owner with a list of past guests can fill a quiet weekday in the monsoon with a message to the families who came last year and said yes to hearing from them."
          },
          {
            "type": "paragraph",
            "text": "If I ran a small property, I would start with the December bookings already in the calendar. Ask each of those guests for a number and their permission at check-in, note why they came, and send them one message with a direct booking link before the same season next year."
          },
          {
            "type": "paragraph",
            "text": "Source: EaseMyTrip, Q2 FY27 media release (BSE filing, 14 November 2026)"
          },
          {
            "type": "paragraph",
            "text": "This column first appeared on HospitalityTech Edition: https://hospitalitytechedition.com/opinion/small-properties-need-their-own-repeat-guest-list/"
          }
        ],
        "title": "Where the money is"
      }
    ],
    "title": "Small Properties Need Their Own Repeat Guest List",
    "date": "18 November 2026"
  },
  {
    "readTime": "4 min read",
    "summary": "Nights booked by Indian travellers on Airbnb grew over 60% in Q3. Small owners should list on more sites and set up their records first.",
    "category": "Distribution",
    "slug": "airbnb-india-growth-case-for-selling-on-more-sites",
    "sourceUrl": "https://hospitalitytechedition.com/opinion/airbnb-india-growth-case-for-selling-on-more-sites/",
    "sections": [
      {
        "paragraphs": [
          "By Sanket Modi, Managing Director, Simplified Management.",
          "Airbnb's third-quarter shareholder letter carries one line that every homestay, villa and small hotel owner in India should read twice. Nights booked by guests from India grew by more than 60% on the platform, and the number of first-time bookers from India rose by more than 80%.",
          'Airbnb calls it "the second consecutive quarter of acceleration" for India, which tells me this is a trend and more than a festival-season spike.',
          '"Origin" matters here. These are Indian travellers, wherever they stay. That is the guest an owner in Lonavala, Coorg or Goa depends on for long weekends and school holidays, and that guest is now learning to book homes on a global platform at a fast clip.',
          "My view is that owners should read this as a reason to sell on more booking sites, and to get their own records in order before they do."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "By Sanket Modi, Managing Director, Simplified Management."
          },
          {
            "type": "paragraph",
            "text": "Airbnb's third-quarter shareholder letter carries one line that every homestay, villa and small hotel owner in India should read twice. Nights booked by guests from India grew by more than 60% on the platform, and the number of first-time bookers from India rose by more than 80%."
          },
          {
            "type": "paragraph",
            "text": 'Airbnb calls it "the second consecutive quarter of acceleration" for India, which tells me this is a trend and more than a festival-season spike.'
          },
          {
            "type": "paragraph",
            "text": '"Origin" matters here. These are Indian travellers, wherever they stay. That is the guest an owner in Lonavala, Coorg or Goa depends on for long weekends and school holidays, and that guest is now learning to book homes on a global platform at a fast clip.'
          },
          {
            "type": "paragraph",
            "text": "My view is that owners should read this as a reason to sell on more booking sites, and to get their own records in order before they do."
          }
        ],
        "title": ""
      },
      {
        "paragraphs": [
          "The strongest argument for staying on a single booking site is simplicity. One calendar, one payout, one set of reviews and one support desk. An owner with three rooms and no staff has a fair point when they say a second site means a second chance of selling the same night twice.",
          "I take that seriously, because a clash costs real money. A cancelled guest leaves a bad review, the site may charge a penalty, and the owner spends the weekend on the phone.",
          "Avoiding that risk has its own price. A property that lives on one site lives on that site's ranking rules, its commission and its view of which guests to show the listing to. When the site changes any of those, the owner finds out from an empty calendar."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The strongest argument for staying on a single booking site is simplicity. One calendar, one payout, one set of reviews and one support desk. An owner with three rooms and no staff has a fair point when they say a second site means a second chance of selling the same night twice."
          },
          {
            "type": "paragraph",
            "text": "I take that seriously, because a clash costs real money. A cancelled guest leaves a bad review, the site may charge a penalty, and the owner spends the weekend on the phone."
          },
          {
            "type": "paragraph",
            "text": "Avoiding that risk has its own price. A property that lives on one site lives on that site's ranking rules, its commission and its view of which guests to show the listing to. When the site changes any of those, the owner finds out from an empty calendar."
          }
        ],
        "title": "Why one site feels safe"
      },
      {
        "paragraphs": [
          "The Indian traveller in Airbnb's numbers does not book in one place. The same family that finds a villa on Airbnb this year may book a hotel on Booking.com or MakeMyTrip next year and a homestay through Instagram the year after. The same letter shows the pull running the other way as well. Airbnb says about 35% of guests whose first Airbnb booking is a hotel return to book a home.",
          "Platforms are building to keep those guests inside their own apps. Booking Holdings has announced a planned $100M investment in Vayo, its new travel agent product, and loyalty programmes are adding rental homes, as Wyndham Rewards did with Homes & Havens. Each of these moves widens the shop window and raises the stakes for any property that is missing from it."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The Indian traveller in Airbnb's numbers does not book in one place. The same family that finds a villa on Airbnb this year may book a hotel on Booking.com or MakeMyTrip next year and a homestay through Instagram the year after. The same letter shows the pull running the other way as well. Airbnb says about 35% of guests whose first Airbnb booking is a hotel return to book a home."
          },
          {
            "type": "paragraph",
            "text": "Platforms are building to keep those guests inside their own apps. Booking Holdings has announced a planned $100M investment in Vayo, its new travel agent product, and loyalty programmes are adding rental homes, as Wyndham Rewards did with Homes & Havens. Each of these moves widens the shop window and raises the stakes for any property that is missing from it."
          }
        ],
        "title": "The guest is already shopping around"
      },
      {
        "paragraphs": [
          "Small owners get stuck at this step. Adding a site is easy. Running three sites from three apps, a notebook and a WhatsApp group is where the money leaks out.",
          "For Indian owners the trouble tends to show up in four places.",
          "Each of these is a record-keeping problem, and each gets worse with every site an owner adds."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Small owners get stuck at this step. Adding a site is easy. Running three sites from three apps, a notebook and a WhatsApp group is where the money leaks out."
          },
          {
            "type": "paragraph",
            "text": "For Indian owners the trouble tends to show up in four places."
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "A calendar that is updated by hand, late at night, after a booking has already come in elsewhere.",
              "Payouts that arrive on different days from different sites, with commissions deducted in different ways.",
              "Co-owners, often family members, who each want to know what their share of the month was.",
              "Guest records that cannot support a GST invoice when a corporate guest asks for one."
            ]
          },
          {
            "type": "paragraph",
            "text": "Each of these is a record-keeping problem, and each gets worse with every site an owner adds."
          }
        ],
        "title": "More sites means more paperwork"
      },
      {
        "paragraphs": [
          "If I owned a small property and read Airbnb's India numbers, I would do three things before the December holidays.",
          "First, list on at least one global site and one Indian site, so the property is visible to the traveller who shops on either.",
          "Second, keep one master calendar that every booking is checked against, and decide in advance who on the team settles a clash and how fast.",
          "Third, write down how money is split. Commission by site, cleaning and staff costs, and each owner's share should come out of the same record every month, so nobody argues over a spreadsheet in January.",
          "Indian guests are booking homes in larger numbers, and the platforms are competing for them. Owners who meet those guests on more than one site, with their records ready for it, will keep more of that demand.",
          "Source: Airbnb, Q3 2026 shareholder letter (SEC Form 8-K, Exhibit 99.1)",
          "This column first appeared on HospitalityTech Edition: https://hospitalitytechedition.com/opinion/airbnb-india-growth-case-for-selling-on-more-sites/"
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "If I owned a small property and read Airbnb's India numbers, I would do three things before the December holidays."
          },
          {
            "type": "paragraph",
            "text": "First, list on at least one global site and one Indian site, so the property is visible to the traveller who shops on either."
          },
          {
            "type": "paragraph",
            "text": "Second, keep one master calendar that every booking is checked against, and decide in advance who on the team settles a clash and how fast."
          },
          {
            "type": "paragraph",
            "text": "Third, write down how money is split. Commission by site, cleaning and staff costs, and each owner's share should come out of the same record every month, so nobody argues over a spreadsheet in January."
          },
          {
            "type": "paragraph",
            "text": "Indian guests are booking homes in larger numbers, and the platforms are competing for them. Owners who meet those guests on more than one site, with their records ready for it, will keep more of that demand."
          },
          {
            "type": "paragraph",
            "text": "Source: Airbnb, Q3 2026 shareholder letter (SEC Form 8-K, Exhibit 99.1)"
          },
          {
            "type": "paragraph",
            "text": "This column first appeared on HospitalityTech Edition: https://hospitalitytechedition.com/opinion/airbnb-india-growth-case-for-selling-on-more-sites/"
          }
        ],
        "title": "What I would do this quarter"
      }
    ],
    "title": "Airbnb's India Growth Makes the Case for Selling on More Sites",
    "date": "7 November 2026"
  },
  {
    "readTime": "4 min read",
    "summary": "A good owner report answers the questions an owner is actually going to ask, before they ask them. Here is what belongs in one.",
    "category": "Operations",
    "slug": "what-to-put-in-a-monthly-owner-report",
    "sourceUrl": "https://www.simplifiedmanagement.in/blog/what-to-put-in-a-monthly-owner-report",
    "sections": [
      {
        "paragraphs": [
          "If you manage a property on behalf of an owner, whether that is a co-owner, an investor, or someone who simply does not want to deal with day-to-day operations, the monthly report is often the entire relationship as far as they are concerned. It is the one artifact that tells them whether their property is being looked after and whether the numbers make sense. A thin or late report erodes trust faster than almost anything else in the arrangement.",
          "It helps to remember why the owner is not doing this themselves in the first place. Most owners in this position are absent by choice, not by neglect, they live elsewhere, they have another job, or they simply prefer not to manage bookings and housekeeping personally. That choice comes with a trade: they give up day-to-day visibility in exchange for someone else handling it well. The monthly report is the mechanism that makes that trade feel fair, because it is the only regular proof that the property is actually being run the way it should be."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "If you manage a property on behalf of an owner, whether that is a co-owner, an investor, or someone who simply does not want to deal with day-to-day operations, the monthly report is often the entire relationship as far as they are concerned. It is the one artifact that tells them whether their property is being looked after and whether the numbers make sense. A thin or late report erodes trust faster than almost anything else in the arrangement."
          },
          {
            "type": "paragraph",
            "text": "It helps to remember why the owner is not doing this themselves in the first place. Most owners in this position are absent by choice, not by neglect, they live elsewhere, they have another job, or they simply prefer not to manage bookings and housekeeping personally. That choice comes with a trade: they give up day-to-day visibility in exchange for someone else handling it well. The monthly report is the mechanism that makes that trade feel fair, because it is the only regular proof that the property is actually being run the way it should be."
          }
        ],
        "title": ""
      },
      {
        "paragraphs": [
          "It is tempting to build a report around whatever numbers are easiest to pull. A better approach is to start from the questions an owner is actually going to ask, and build the report to answer them before they have to."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "It is tempting to build a report around whatever numbers are easiest to pull. A better approach is to start from the questions an owner is actually going to ask, and build the report to answer them before they have to."
          },
          {
            "type": "list",
            "items": [
              "How many nights were booked this month, and at what occupancy rate?",
              "What did the property earn, gross and net of fees and expenses?",
              "Which channels did the bookings come from?",
              "What expenses came out of that revenue, and what were they for?",
              "Is anything upcoming that the owner should know about, a repair, a maintenance issue, a slow patch on the calendar?"
            ],
            "ordered": false
          }
        ],
        "title": "Start from the owner's questions, not your data"
      },
      {
        "paragraphs": [
          "At minimum, a monthly report should show occupancy for the month, gross booking revenue, channel commissions and fees, any operating expenses attributed to the property, and the net payout the owner is receiving. Each of these should be able to stand up to a follow-up question. If an owner asks why net is lower than they expected, the report should already contain the answer, a maintenance cost, a longer-than-usual vacancy, a heavier commission month, rather than sending you back to reconstruct it after the fact.",
          "For co-owned or partner-managed properties, the report also needs to show how the split was applied on this month's numbers specifically, not just state the final figure. An owner who sees a bare 'your share: X' with no visible calculation behind it is far more likely to ask for a breakdown than one who sees the split applied line by line."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "At minimum, a monthly report should show occupancy for the month, gross booking revenue, channel commissions and fees, any operating expenses attributed to the property, and the net payout the owner is receiving. Each of these should be able to stand up to a follow-up question. If an owner asks why net is lower than they expected, the report should already contain the answer, a maintenance cost, a longer-than-usual vacancy, a heavier commission month, rather than sending you back to reconstruct it after the fact."
          },
          {
            "type": "paragraph",
            "text": "For co-owned or partner-managed properties, the report also needs to show how the split was applied on this month's numbers specifically, not just state the final figure. An owner who sees a bare 'your share: X' with no visible calculation behind it is far more likely to ask for a breakdown than one who sees the split applied line by line."
          }
        ],
        "title": "The core numbers"
      },
      {
        "paragraphs": [
          "Consider a two-bedroom coastal villa managed on behalf of an out-of-town owner. A complete report for the month covers 21 booked nights out of 30 available, listing which nights came from which channel, a gross revenue figure, channel commissions itemized separately from the operator's own management fee, a note on a one-off expense for pool maintenance that month, and the resulting net payout. It also flags that the following month includes a public holiday weekend where the rate has already been adjusted upward, and that a routine appliance service is scheduled and will show up as a small expense next month rather than arriving as a surprise later. None of this requires more than a page, but every line answers a question the owner would otherwise have to ask."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Consider a two-bedroom coastal villa managed on behalf of an out-of-town owner. A complete report for the month covers 21 booked nights out of 30 available, listing which nights came from which channel, a gross revenue figure, channel commissions itemized separately from the operator's own management fee, a note on a one-off expense for pool maintenance that month, and the resulting net payout. It also flags that the following month includes a public holiday weekend where the rate has already been adjusted upward, and that a routine appliance service is scheduled and will show up as a small expense next month rather than arriving as a surprise later. None of this requires more than a page, but every line answers a question the owner would otherwise have to ask."
          }
        ],
        "title": "A worked example of a complete report"
      },
      {
        "paragraphs": [
          "The most common failure is not wrong numbers, it is inconsistency. A report that includes channel-level detail one month and skips it the next makes an owner wonder what changed, even when nothing did. Reports that arrive on a different day each month, or skip a month during a busy period, do more damage to trust than a report with a slightly disappointing occupancy number, because a late or inconsistent report reads as neglect, regardless of the actual performance underneath it.",
          "A related failure shows up when a property is managed by a small team and the person who usually sends the report is unavailable for a month. If the report only exists as a manually built spreadsheet that one person knows how to assemble, that absence becomes the owner's problem too, in the form of a missed or rushed report. A process that any team member can execute from the same underlying records is more resilient than one that lives in a single person's head or personal file.",
          "The other common gap is context. A number on its own, occupancy was 62 percent, does not tell an owner whether that is good, bad, or normal for the season. A short note, one or two lines, on what drove the month, a slow patch that matched the wider market, a booking surge around a local event, is often worth more to the relationship than another row of data."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The most common failure is not wrong numbers, it is inconsistency. A report that includes channel-level detail one month and skips it the next makes an owner wonder what changed, even when nothing did. Reports that arrive on a different day each month, or skip a month during a busy period, do more damage to trust than a report with a slightly disappointing occupancy number, because a late or inconsistent report reads as neglect, regardless of the actual performance underneath it."
          },
          {
            "type": "paragraph",
            "text": "A related failure shows up when a property is managed by a small team and the person who usually sends the report is unavailable for a month. If the report only exists as a manually built spreadsheet that one person knows how to assemble, that absence becomes the owner's problem too, in the form of a missed or rushed report. A process that any team member can execute from the same underlying records is more resilient than one that lives in a single person's head or personal file."
          },
          {
            "type": "paragraph",
            "text": "The other common gap is context. A number on its own, occupancy was 62 percent, does not tell an owner whether that is good, bad, or normal for the season. A short note, one or two lines, on what drove the month, a slow patch that matched the wider market, a booking surge around a local event, is often worth more to the relationship than another row of data."
          }
        ],
        "title": "Where reports fall apart in practice"
      },
      {
        "paragraphs": [
          "Manually assembling this from OTA extranets, bank statements and a maintenance log every month is exactly the kind of task that gets rushed or delayed when things get busy, which is precisely when an owner most wants reassurance that things are under control. The more the underlying booking, payment and expense data already lives in one system, the less work it takes to turn it into a report an owner can trust every single month.",
          "There is also a compounding benefit to keeping this consistent over a year or more: an owner who has twelve straight months of comparable, complete reports can see their own seasonal patterns clearly, which quarter tends to be strongest, when maintenance costs cluster, whether a rate change last spring actually moved occupancy. That kind of longer view is only available if every month was captured the same way, which is exactly what breaks down when reports are rebuilt from scratch by hand each time.",
          "Simplified Management keeps bookings, channel-level revenue, and partner splits together as they happen, so building a monthly owner report is a matter of pulling from records that are already organized, rather than reconstructing a month's activity from scattered sources right before the report is due."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Manually assembling this from OTA extranets, bank statements and a maintenance log every month is exactly the kind of task that gets rushed or delayed when things get busy, which is precisely when an owner most wants reassurance that things are under control. The more the underlying booking, payment and expense data already lives in one system, the less work it takes to turn it into a report an owner can trust every single month."
          },
          {
            "type": "paragraph",
            "text": "There is also a compounding benefit to keeping this consistent over a year or more: an owner who has twelve straight months of comparable, complete reports can see their own seasonal patterns clearly, which quarter tends to be strongest, when maintenance costs cluster, whether a rate change last spring actually moved occupancy. That kind of longer view is only available if every month was captured the same way, which is exactly what breaks down when reports are rebuilt from scratch by hand each time."
          },
          {
            "type": "paragraph",
            "text": "Simplified Management keeps bookings, channel-level revenue, and partner splits together as they happen, so building a monthly owner report is a matter of pulling from records that are already organized, rather than reconstructing a month's activity from scattered sources right before the report is due."
          }
        ],
        "title": "Making this repeatable without rebuilding it by hand every month"
      }
    ],
    "title": "What to put in a monthly owner report",
    "date": "18 July 2026"
  },
  {
    "readTime": "4 min read",
    "summary": "GST compliance starts with clean records long before it reaches your CA. Here is what to keep organized on every booking, and why it matters.",
    "category": "Operations",
    "slug": "what-a-gst-ready-booking-record-looks-like",
    "sourceUrl": "https://www.simplifiedmanagement.in/blog/what-a-gst-ready-booking-record-looks-like",
    "sections": [
      {
        "paragraphs": [
          "This is not tax advice. It is a look at the record-keeping habits that make GST compliance easier once your accountant gets involved, because the biggest source of friction at filing time is usually not the tax rule itself, it is scrambling to reconstruct booking details that should have been captured months earlier."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "This is not tax advice. It is a look at the record-keeping habits that make GST compliance easier once your accountant gets involved, because the biggest source of friction at filing time is usually not the tax rule itself, it is scrambling to reconstruct booking details that should have been captured months earlier."
          }
        ],
        "title": ""
      },
      {
        "paragraphs": [
          "Short-term rental income sits at the intersection of property, hospitality and platform commerce, and how it gets treated can depend on factors like registration status, turnover, and the structure of the business. Rather than guessing at specifics here, the practical starting point for any operator is to confirm your own GST obligations and applicable treatment with a qualified CA, and to build booking records that give that CA everything they need without a scavenger hunt.",
          "Whatever the specifics turn out to be for your business, one thing holds across the board: an accountant working from complete, organized records can do their job accurately and quickly, and one working from scattered screenshots, WhatsApp confirmations and half-updated spreadsheets cannot, no matter how good they are.",
          "This is worth saying plainly because it is easy to assume compliance is mainly about knowing the right rule. In practice, most of the actual work is upstream of any rule: it is having a complete, dated, correctly attributed record of every booking to apply that rule to. A CA who is confident about the applicable treatment can still only work as accurately as the records they are handed, which is exactly the part an operator controls day to day, independent of whatever the specific tax position turns out to be."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Short-term rental income sits at the intersection of property, hospitality and platform commerce, and how it gets treated can depend on factors like registration status, turnover, and the structure of the business. Rather than guessing at specifics here, the practical starting point for any operator is to confirm your own GST obligations and applicable treatment with a qualified CA, and to build booking records that give that CA everything they need without a scavenger hunt."
          },
          {
            "type": "paragraph",
            "text": "Whatever the specifics turn out to be for your business, one thing holds across the board: an accountant working from complete, organized records can do their job accurately and quickly, and one working from scattered screenshots, WhatsApp confirmations and half-updated spreadsheets cannot, no matter how good they are."
          },
          {
            "type": "paragraph",
            "text": "This is worth saying plainly because it is easy to assume compliance is mainly about knowing the right rule. In practice, most of the actual work is upstream of any rule: it is having a complete, dated, correctly attributed record of every booking to apply that rule to. A CA who is confident about the applicable treatment can still only work as accurately as the records they are handed, which is exactly the part an operator controls day to day, independent of whatever the specific tax position turns out to be."
          }
        ],
        "title": "Why booking records matter for GST"
      },
      {
        "paragraphs": [
          "Think of it from your CA's perspective at filing time. For every booking, they generally want to see the same handful of things, consistently captured, rather than reconstructed after the fact."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Think of it from your CA's perspective at filing time. For every booking, they generally want to see the same handful of things, consistently captured, rather than reconstructed after the fact."
          },
          {
            "type": "list",
            "items": [
              "Which property the booking was for, and its location, since treatment can vary by state and property type",
              "The channel the booking came from (Airbnb, Booking.com, direct, etc.), since platform commissions and how they were handled matter",
              "The gross booking amount, any commission or fees deducted by the channel, and the net amount received",
              "The dates of stay, not just the date the booking was made, since these can be different tax periods",
              "Any invoices or receipts issued to the guest or generated by the platform"
            ],
            "ordered": false
          }
        ],
        "title": "What a clean record includes"
      },
      {
        "paragraphs": [
          "For an operator running one property and taking most bookings through a single OTA, keeping this organized by hand is manageable. It stops being manageable once bookings are spread across five or six channels, each with its own commission structure, payout schedule and reporting format. Reconciling all of that manually at quarter end is exactly the kind of task that eats a weekend and still leaves gaps, because a booking confirmation from one platform rarely arrives in the same format as one from another.",
          "The other common failure point is timing. Bookings made in one month for stays in a later month, cancellations that come with partial refunds, and commission adjustments that land after the original booking record was created, all of these need to be tracked as they happen, not reconstructed weeks later from memory and email search."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "For an operator running one property and taking most bookings through a single OTA, keeping this organized by hand is manageable. It stops being manageable once bookings are spread across five or six channels, each with its own commission structure, payout schedule and reporting format. Reconciling all of that manually at quarter end is exactly the kind of task that eats a weekend and still leaves gaps, because a booking confirmation from one platform rarely arrives in the same format as one from another."
          },
          {
            "type": "paragraph",
            "text": "The other common failure point is timing. Bookings made in one month for stays in a later month, cancellations that come with partial refunds, and commission adjustments that land after the original booking record was created, all of these need to be tracked as they happen, not reconstructed weeks later from memory and email search."
          }
        ],
        "title": "Where this usually falls apart"
      },
      {
        "paragraphs": [
          "For an operator managing several properties, sometimes across more than one state or city, the record-keeping question gets a layer more involved, since treatment can differ by location and each property may need to be tracked as its own unit rather than folded into one portfolio-wide number. This is exactly the kind of structural detail a CA needs to weigh in on directly, since it depends on specifics of registration and business structure that vary operator to operator. What an operator can control regardless of how that question resolves is making sure every booking record is already tagged to the correct property and date range, so that whatever structure the CA recommends, the underlying data supports it without a re-tagging exercise first."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "For an operator managing several properties, sometimes across more than one state or city, the record-keeping question gets a layer more involved, since treatment can differ by location and each property may need to be tracked as its own unit rather than folded into one portfolio-wide number. This is exactly the kind of structural detail a CA needs to weigh in on directly, since it depends on specifics of registration and business structure that vary operator to operator. What an operator can control regardless of how that question resolves is making sure every booking record is already tagged to the correct property and date range, so that whatever structure the CA recommends, the underlying data supports it without a re-tagging exercise first."
          }
        ],
        "title": "What multi-property operators run into specifically"
      },
      {
        "paragraphs": [
          "The operators who find filing season the least stressful are usually the ones who treat record-keeping as something that happens the moment a booking is confirmed, not something they catch up on before a deadline. That can be as simple as making sure every booking, whichever channel it came from, gets logged with its property, gross amount, and commission the same day it is confirmed, rather than letting a backlog build up that someone has to reconstruct later from memory and inbox search. Small and consistent beats occasional and thorough, because the small version never requires anyone to remember what happened six weeks ago."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The operators who find filing season the least stressful are usually the ones who treat record-keeping as something that happens the moment a booking is confirmed, not something they catch up on before a deadline. That can be as simple as making sure every booking, whichever channel it came from, gets logged with its property, gross amount, and commission the same day it is confirmed, rather than letting a backlog build up that someone has to reconstruct later from memory and inbox search. Small and consistent beats occasional and thorough, because the small version never requires anyone to remember what happened six weeks ago."
          }
        ],
        "title": "A habit that pays off well before filing season"
      },
      {
        "paragraphs": [
          "A property management system will not tell you what rate applies or how to file, that is squarely a job for your CA. What it can do is keep every booking's core details, property, channel, amounts, dates, consistently recorded in one place as bookings happen, rather than scattered across OTA extranets and spreadsheets that need to be stitched together later.",
          "Simplified Management centralizes booking and payment records across your connected channels, so when it is time to sit down with your CA, the underlying data is already organized by property and by booking rather than needing to be assembled first. Again: confirm the specific GST treatment that applies to your business with a CA. What this changes is how much work it takes to hand them accurate records when you do."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "A property management system will not tell you what rate applies or how to file, that is squarely a job for your CA. What it can do is keep every booking's core details, property, channel, amounts, dates, consistently recorded in one place as bookings happen, rather than scattered across OTA extranets and spreadsheets that need to be stitched together later."
          },
          {
            "type": "paragraph",
            "text": "Simplified Management centralizes booking and payment records across your connected channels, so when it is time to sit down with your CA, the underlying data is already organized by property and by booking rather than needing to be assembled first. Again: confirm the specific GST treatment that applies to your business with a CA. What this changes is how much work it takes to hand them accurate records when you do."
          }
        ],
        "title": "How a PMS helps with this, without replacing your CA"
      }
    ],
    "title": "What a GST-ready booking record actually looks like",
    "date": "11 July 2026"
  },
  {
    "readTime": "4 min read",
    "summary": "Unsold nights usually get blamed on low demand, but the real issue is often a rate that never moved. Here is how to tell the difference.",
    "category": "Guides",
    "slug": "why-empty-nights-are-not-a-demand-problem",
    "sourceUrl": "https://www.simplifiedmanagement.in/blog/why-empty-nights-are-not-a-demand-problem",
    "sections": [
      {
        "paragraphs": [
          "When a property sits empty for a stretch of nights, the instinct is to assume demand is soft, the location is having a slow month, or the listing needs better photos. Sometimes that is true. Far more often, the actual cause is simpler and easier to fix: the rate was set once and left alone while everything around it, the season, the competition, the day of week, kept moving."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "When a property sits empty for a stretch of nights, the instinct is to assume demand is soft, the location is having a slow month, or the listing needs better photos. Sometimes that is true. Far more often, the actual cause is simpler and easier to fix: the rate was set once and left alone while everything around it, the season, the competition, the day of week, kept moving."
          }
        ],
        "title": ""
      },
      {
        "paragraphs": [
          "A lot of independent operators set a rate when they list a property and revisit it only occasionally, maybe once a season if that. That rate might have made sense on the day it was set. It rarely stays right for long, because demand for short-term rentals is not flat. It moves with weekends, holidays, local events, school breaks, and how many similar properties are competing for the same guests that week.",
          "A flat rate is, by definition, wrong most of the time. It is sometimes too low, leaving money on the table during high-demand weekends. It is sometimes too high, sitting empty on a quiet Tuesday when a lower rate would have filled the room. Both mistakes look identical from the owner's side: nights that did not sell, or sold for less than they should have. Only one of them shows up as an empty calendar, which is why it gets the attention while the other quietly costs money without anyone noticing."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "A lot of independent operators set a rate when they list a property and revisit it only occasionally, maybe once a season if that. That rate might have made sense on the day it was set. It rarely stays right for long, because demand for short-term rentals is not flat. It moves with weekends, holidays, local events, school breaks, and how many similar properties are competing for the same guests that week."
          },
          {
            "type": "paragraph",
            "text": "A flat rate is, by definition, wrong most of the time. It is sometimes too low, leaving money on the table during high-demand weekends. It is sometimes too high, sitting empty on a quiet Tuesday when a lower rate would have filled the room. Both mistakes look identical from the owner's side: nights that did not sell, or sold for less than they should have. Only one of them shows up as an empty calendar, which is why it gets the attention while the other quietly costs money without anyone noticing."
          }
        ],
        "title": "The rate that never moves"
      },
      {
        "paragraphs": [
          "Before assuming a property has a demand problem, it helps to check a few things that point specifically at price rather than location or product.",
          "If nearby comparable properties are booking at a higher rate than yours for the same dates, that is not a demand signal working against you, it is unclaimed demand. If your weekday nights sit empty while weekends fill reliably, that is a pattern a flat rate cannot respond to, because it treats every night the same."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Before assuming a property has a demand problem, it helps to check a few things that point specifically at price rather than location or product."
          },
          {
            "type": "list",
            "items": [
              "Compare your rate against similar properties nearby for the same dates, not against your own rate last season",
              "Look at which specific nights go unsold: if it is consistently weekdays while weekends fill, that is a pricing pattern, not a demand problem",
              "Check whether the rate changed at all around a local event, holiday, or long weekend, or stayed exactly the same as a normal week",
              "Notice whether inquiries are coming in but not converting to bookings, which often points at rate rather than visibility"
            ],
            "ordered": false
          },
          {
            "type": "paragraph",
            "text": "If nearby comparable properties are booking at a higher rate than yours for the same dates, that is not a demand signal working against you, it is unclaimed demand. If your weekday nights sit empty while weekends fill reliably, that is a pattern a flat rate cannot respond to, because it treats every night the same."
          }
        ],
        "title": "How to tell a pricing problem from an actual demand problem"
      },
      {
        "paragraphs": [
          "Take a two-bedroom homestay near a hill station that books reliably on weekends but has sat empty on weeknights for the past two months. The owner's first instinct is that interest in the area has cooled. A quick comparison against five similar listings nearby for the same weeknights shows three of them booked, at a noticeably lower rate than what this property is listed at. The other two are also sitting empty, at rates close to this one's. That split is the tell: it is not that weeknight demand vanished from the area, it is that this property's weeknight rate is out of step with what is actually converting nearby. Adjusting the weekday rate down, while leaving the weekend rate untouched since weekends are already filling, addresses the actual gap instead of the assumed one."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Take a two-bedroom homestay near a hill station that books reliably on weekends but has sat empty on weeknights for the past two months. The owner's first instinct is that interest in the area has cooled. A quick comparison against five similar listings nearby for the same weeknights shows three of them booked, at a noticeably lower rate than what this property is listed at. The other two are also sitting empty, at rates close to this one's. That split is the tell: it is not that weeknight demand vanished from the area, it is that this property's weeknight rate is out of step with what is actually converting nearby. Adjusting the weekday rate down, while leaving the weekend rate untouched since weekends are already filling, addresses the actual gap instead of the assumed one."
          }
        ],
        "title": "A worked example"
      },
      {
        "paragraphs": [
          "You do not need a complex revenue management system to capture most of this. A workable starting framework for a homestay or small portfolio looks something like this."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "You do not need a complex revenue management system to capture most of this. A workable starting framework for a homestay or small portfolio looks something like this."
          },
          {
            "type": "list",
            "items": [
              "Set a base rate for an ordinary weekday with no local event nearby",
              "Add a weekend premium for Friday and Saturday nights, sized to what comparable properties charge for the same nights",
              "Build a separate tier for known high-demand periods: major holidays, local festivals, wedding season if that is relevant to your market",
              "Build a lower tier for genuinely slow periods, monsoon lulls in some markets, the off-season in hill and beach destinations, rather than leaving the base rate to absorb the gap",
              "Revisit all of it at least once a quarter, since what counted as a slow period last year may not hold this year"
            ],
            "ordered": false
          }
        ],
        "title": "A simple seasonal pricing framework"
      },
      {
        "paragraphs": [
          "Even operators who understand this in principle often do not act on it, because updating rates across several channels by hand is tedious enough that it keeps getting deferred. If changing a weekend rate means logging into five separate OTA extranets, that change is far less likely to happen consistently, which quietly pulls an operator back toward the flat-rate trap this whole approach is meant to avoid.",
          "There is also a psychological version of this friction. Even operators with the discipline to update rates regularly often hesitate to lower a rate, because it can feel like conceding that the property is worth less. That framing gets the economics backwards: an empty night earns nothing, so a lower rate that fills it earns more than a higher rate that sits unsold. The goal is not to always charge more, it is to charge what each specific night is actually worth, which is sometimes more and sometimes less than the flat rate currently on the listing.",
          "Centralized rate control removes that friction: set the rate once and it applies across every connected channel, so a seasonal or weekend adjustment is one change instead of five. Simplified Management gives you that single point of control across your connected OTAs, so pricing with intent does not depend on how much patience you have left for extranet logins at the end of a long day."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Even operators who understand this in principle often do not act on it, because updating rates across several channels by hand is tedious enough that it keeps getting deferred. If changing a weekend rate means logging into five separate OTA extranets, that change is far less likely to happen consistently, which quietly pulls an operator back toward the flat-rate trap this whole approach is meant to avoid."
          },
          {
            "type": "paragraph",
            "text": "There is also a psychological version of this friction. Even operators with the discipline to update rates regularly often hesitate to lower a rate, because it can feel like conceding that the property is worth less. That framing gets the economics backwards: an empty night earns nothing, so a lower rate that fills it earns more than a higher rate that sits unsold. The goal is not to always charge more, it is to charge what each specific night is actually worth, which is sometimes more and sometimes less than the flat rate currently on the listing."
          },
          {
            "type": "paragraph",
            "text": "Centralized rate control removes that friction: set the rate once and it applies across every connected channel, so a seasonal or weekend adjustment is one change instead of five. Simplified Management gives you that single point of control across your connected OTAs, so pricing with intent does not depend on how much patience you have left for extranet logins at the end of a long day."
          }
        ],
        "title": "Where the mechanics get in the way"
      },
      {
        "paragraphs": [
          "A pricing framework set up once and never revisited eventually turns back into the same flat-rate problem it was meant to solve, just with more tiers baked in. The properties that stay consistently well-priced tend to have someone glance at occupancy and nearby comparables on a set cadence, weekly for a portfolio that is actively managed, monthly at minimum, rather than waiting for a stretch of empty nights to prompt a review.",
          "Empty nights are worth investigating, but the first place to look is the rate sheet, not the listing itself. A property in a genuinely soft market still benefits from pricing that flexes with actual demand; a property with strong underlying demand and a flat rate is very often just underpriced or overpriced on the wrong nights, not undesired."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "A pricing framework set up once and never revisited eventually turns back into the same flat-rate problem it was meant to solve, just with more tiers baked in. The properties that stay consistently well-priced tend to have someone glance at occupancy and nearby comparables on a set cadence, weekly for a portfolio that is actively managed, monthly at minimum, rather than waiting for a stretch of empty nights to prompt a review."
          },
          {
            "type": "paragraph",
            "text": "Empty nights are worth investigating, but the first place to look is the rate sheet, not the listing itself. A property in a genuinely soft market still benefits from pricing that flexes with actual demand; a property with strong underlying demand and a flat rate is very often just underpriced or overpriced on the wrong nights, not undesired."
          }
        ],
        "title": "Building the review into a routine, not a one-time fix"
      }
    ],
    "title": "Why your empty nights are not a demand problem",
    "date": "4 July 2026"
  },
  {
    "readTime": "5 min read",
    "summary": "Double bookings look random from the outside, but they trace back to three specific gaps in how a calendar gets updated. Here is where to look first.",
    "category": "Channel Management",
    "slug": "where-double-bookings-actually-start",
    "sourceUrl": "https://www.simplifiedmanagement.in/blog/where-double-bookings-actually-start",
    "sections": [
      {
        "paragraphs": [
          "Ask an operator where a double booking came from and the answer is often that the platform glitched. Almost always, it did not. The OTA processed the booking it was shown correctly. The problem sits earlier, in the gap between when a night actually sold and when every other channel found out about it.",
          "That gap has a shape. It is not random, and it is not evenly distributed across your bookings. In practice, nearly every double booking traces back to one of three specific points, and knowing which one is causing yours is the difference between fixing the actual problem and just hoping it does not happen again."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Ask an operator where a double booking came from and the answer is often that the platform glitched. Almost always, it did not. The OTA processed the booking it was shown correctly. The problem sits earlier, in the gap between when a night actually sold and when every other channel found out about it."
          },
          {
            "type": "paragraph",
            "text": "That gap has a shape. It is not random, and it is not evenly distributed across your bookings. In practice, nearly every double booking traces back to one of three specific points, and knowing which one is causing yours is the difference between fixing the actual problem and just hoping it does not happen again."
          }
        ],
        "title": ""
      },
      {
        "paragraphs": [
          "This is the most common one, especially for smaller operators. A guest calls or messages you directly, you agree on dates, and you make a mental note to block the calendar later. Later gets pushed by whatever else is happening that day, and in the meantime a booking comes in through Airbnb or Booking.com for an overlapping date, because nothing on any calendar showed those nights as unavailable.",
          "The fix here is not remembering better. It is removing the step where a booking exists only in your head or in a chat thread before it exists on a calendar. Any confirmed stay, however it was booked, needs to hit the calendar within minutes, not by the end of the day."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "This is the most common one, especially for smaller operators. A guest calls or messages you directly, you agree on dates, and you make a mental note to block the calendar later. Later gets pushed by whatever else is happening that day, and in the meantime a booking comes in through Airbnb or Booking.com for an overlapping date, because nothing on any calendar showed those nights as unavailable."
          },
          {
            "type": "paragraph",
            "text": "The fix here is not remembering better. It is removing the step where a booking exists only in your head or in a chat thread before it exists on a calendar. Any confirmed stay, however it was booked, needs to hit the calendar within minutes, not by the end of the day."
          }
        ],
        "title": "Gap one: the update that never left your head"
      },
      {
        "paragraphs": [
          "Many calendar connections between platforms rely on iCal feeds, which pull updates on an interval rather than the moment something changes. Depending on the platforms involved, that interval can run from a few minutes to several hours. During a busy weekend, or a flash sale, or simply a normal day with steady demand, several hours is more than enough time for the same night to sell twice.",
          "This gap is invisible until it is not. Everything looks fine on both calendars right up until the moment two confirmations land within the same sync window. Operators who have never had a double booking often assume their setup is fine, when really they have just been lucky with timing so far."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Many calendar connections between platforms rely on iCal feeds, which pull updates on an interval rather than the moment something changes. Depending on the platforms involved, that interval can run from a few minutes to several hours. During a busy weekend, or a flash sale, or simply a normal day with steady demand, several hours is more than enough time for the same night to sell twice."
          },
          {
            "type": "paragraph",
            "text": "This gap is invisible until it is not. Everything looks fine on both calendars right up until the moment two confirmations land within the same sync window. Operators who have never had a double booking often assume their setup is fine, when really they have just been lucky with timing so far."
          }
        ],
        "title": "Gap two: the sync that runs on its own schedule"
      },
      {
        "paragraphs": [
          "The third gap shows up as a portfolio grows. A property that started on two channels expands to five or six, and somewhere in that growth, one channel gets added without being folded into the same calendar-management routine as the others. Maybe it is a smaller regional platform, maybe it is a listing a team member set up and never mentioned. Either way, it sits outside the loop that keeps the main channels in sync, and it becomes the channel that quietly oversells."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The third gap shows up as a portfolio grows. A property that started on two channels expands to five or six, and somewhere in that growth, one channel gets added without being folded into the same calendar-management routine as the others. Maybe it is a smaller regional platform, maybe it is a listing a team member set up and never mentioned. Either way, it sits outside the loop that keeps the main channels in sync, and it becomes the channel that quietly oversells."
          },
          {
            "type": "list",
            "items": [
              "Gap one: a confirmed stay that has not been entered anywhere yet",
              "Gap two: a sync interval long enough for a second booking to land in between",
              "Gap three: a channel that exists but was never brought into the same sync setup as the rest"
            ],
            "ordered": false
          }
        ],
        "title": "Gap three: the channel nobody was watching"
      },
      {
        "paragraphs": [
          "If double bookings are a recurring problem rather than a one-off, it is worth tracing the last two or three back to their source instead of treating them as bad luck. Pull up the booking times on both reservations and ask a few questions: was one of them a direct or phone booking that took time to reach the calendar? Did both bookings land within a short window of each other, pointing at a sync delay rather than a forgotten update? Was the property listed on a channel that nobody remembers actively managing?",
          "Most operators, once they trace a few incidents this way, find that one gap accounts for the majority of their collisions, not an even split across all three. That matters, because it tells you where to spend your effort first rather than trying to fix everything at once."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "If double bookings are a recurring problem rather than a one-off, it is worth tracing the last two or three back to their source instead of treating them as bad luck. Pull up the booking times on both reservations and ask a few questions: was one of them a direct or phone booking that took time to reach the calendar? Did both bookings land within a short window of each other, pointing at a sync delay rather than a forgotten update? Was the property listed on a channel that nobody remembers actively managing?"
          },
          {
            "type": "list",
            "items": [
              "If the losing booking was direct or offline, look at gap one: how fast confirmed stays reach the calendar",
              "If both bookings landed close together in time, look at gap two: the sync interval between the platforms involved",
              "If the channel involved is one you rarely think about, look at gap three: whether it was ever brought into your main sync setup"
            ],
            "ordered": false
          },
          {
            "type": "paragraph",
            "text": "Most operators, once they trace a few incidents this way, find that one gap accounts for the majority of their collisions, not an even split across all three. That matters, because it tells you where to spend your effort first rather than trying to fix everything at once."
          }
        ],
        "title": "How to tell which gap is yours"
      },
      {
        "paragraphs": [
          "One property on two channels can absorb an occasional slip. An operator running ten properties across six channels cannot, because the number of possible collision points multiplies with every property and every channel added. What was a rare inconvenience at small scale becomes a near-certainty at portfolio scale, unless the underlying sync mechanism changes rather than just the amount of attention you throw at it.",
          "This is also where the cost of the problem changes shape. At small scale, a double booking is an awkward phone call and a refunded night. At portfolio scale, it becomes a recurring line item, cancellation penalties, discounted relocations, and staff time spent untangling which guest actually has the room, that adds up month over month without ever showing up as a single dramatic loss anyone flags for attention."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "One property on two channels can absorb an occasional slip. An operator running ten properties across six channels cannot, because the number of possible collision points multiplies with every property and every channel added. What was a rare inconvenience at small scale becomes a near-certainty at portfolio scale, unless the underlying sync mechanism changes rather than just the amount of attention you throw at it."
          },
          {
            "type": "paragraph",
            "text": "This is also where the cost of the problem changes shape. At small scale, a double booking is an awkward phone call and a refunded night. At portfolio scale, it becomes a recurring line item, cancellation penalties, discounted relocations, and staff time spent untangling which guest actually has the room, that adds up month over month without ever showing up as a single dramatic loss anyone flags for attention."
          }
        ],
        "title": "Why this matters more as you scale"
      },
      {
        "paragraphs": [
          "Spread across five properties and a spreadsheet, a typical morning for an operator without a shared calendar looks like this: open one tab for Airbnb's host dashboard, another for Booking.com's extranet, a third for a domestic OTA, then cross-reference all three against a WhatsApp thread of direct-booking requests before deciding which nights are actually free to quote a new guest. That routine, repeated daily across five properties, is not just tedious, it is exactly the environment where all three gaps live at once: an update forgotten between tabs, a sync interval nobody is tracking, and a listing on a channel that gets checked less often than the rest because it brings in fewer bookings.",
          "The operators who eventually fix this rarely do it by getting faster at the spreadsheet-and-tabs routine. They fix it by removing the routine, replacing five separate checks with one calendar that already reflects what happened on every channel, so there is nothing left to cross-reference by hand."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Spread across five properties and a spreadsheet, a typical morning for an operator without a shared calendar looks like this: open one tab for Airbnb's host dashboard, another for Booking.com's extranet, a third for a domestic OTA, then cross-reference all three against a WhatsApp thread of direct-booking requests before deciding which nights are actually free to quote a new guest. That routine, repeated daily across five properties, is not just tedious, it is exactly the environment where all three gaps live at once: an update forgotten between tabs, a sync interval nobody is tracking, and a listing on a channel that gets checked less often than the rest because it brings in fewer bookings."
          },
          {
            "type": "paragraph",
            "text": "The operators who eventually fix this rarely do it by getting faster at the spreadsheet-and-tabs routine. They fix it by removing the routine, replacing five separate checks with one calendar that already reflects what happened on every channel, so there is nothing left to cross-reference by hand."
          }
        ],
        "title": "A day-in-the-life version of the same three gaps"
      },
      {
        "paragraphs": [
          "The common thread across all three gaps is a calendar that is not actually one calendar. Each fix on its own, being faster to log direct bookings, choosing platforms with tighter sync, being disciplined about onboarding new channels, helps. But the more durable fix is structural: one master calendar that every channel reads from and writes to, so there is no separate mental note, no waiting on an interval, and no orphaned channel outside the loop.",
          "With Simplified Management, availability changes on any connected channel sync back to one master calendar, and out to every other connected channel, so a booking taken anywhere closes that night everywhere else. It does not eliminate the need for good habits around logging direct bookings quickly, but it removes the two gaps that no amount of diligence can fully close on its own."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The common thread across all three gaps is a calendar that is not actually one calendar. Each fix on its own, being faster to log direct bookings, choosing platforms with tighter sync, being disciplined about onboarding new channels, helps. But the more durable fix is structural: one master calendar that every channel reads from and writes to, so there is no separate mental note, no waiting on an interval, and no orphaned channel outside the loop."
          },
          {
            "type": "paragraph",
            "text": "With Simplified Management, availability changes on any connected channel sync back to one master calendar, and out to every other connected channel, so a booking taken anywhere closes that night everywhere else. It does not eliminate the need for good habits around logging direct bookings quickly, but it removes the two gaps that no amount of diligence can fully close on its own."
          }
        ],
        "title": "Closing all three gaps at once"
      }
    ],
    "title": "Where double bookings actually start (it is not the OTA's fault)",
    "date": "27 June 2026"
  },
  {
    "readTime": "6 min read",
    "summary": "Double bookings cost you money and reviews. Here is how cross-channel sync cuts them down across every OTA you sell on.",
    "category": "Channel Management",
    "slug": "stop-double-bookings-airbnb-booking-com",
    "sourceUrl": "https://www.simplifiedmanagement.in/blog/stop-double-bookings-airbnb-booking-com",
    "sections": [
      {
        "paragraphs": [
          "If you list the same property on Airbnb, Booking.com, Agoda and a few other channels, a double booking is not a matter of if, but when. The moment two guests book the same night on two different platforms, you are forced to cancel one, eat the penalty, and take a hit on your ranking and reviews.",
          "It rarely feels dramatic when it happens. You get a booking confirmation email from one platform, then a notification from another for the same dates, and for a moment you assume it is a mistake in the app rather than a mistake in your process. By the time you have confirmed it is real, one guest has already made travel plans around a stay that no longer exists."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "If you list the same property on Airbnb, Booking.com, Agoda and a few other channels, a double booking is not a matter of if, but when. The moment two guests book the same night on two different platforms, you are forced to cancel one, eat the penalty, and take a hit on your ranking and reviews."
          },
          {
            "type": "paragraph",
            "text": "It rarely feels dramatic when it happens. You get a booking confirmation email from one platform, then a notification from another for the same dates, and for a moment you assume it is a mistake in the app rather than a mistake in your process. By the time you have confirmed it is real, one guest has already made travel plans around a stay that no longer exists."
          }
        ],
        "title": ""
      },
      {
        "paragraphs": [
          "Each OTA keeps its own copy of your calendar. Unless those calendars talk to each other, there is a window where one channel does not know a night was just sold on another. Manual updates and iCal links, which sync on a delay, leave that window wide open.",
          "In practice, the collision starts in one of three places. First, someone updates availability on one platform's extranet and forgets, or runs out of time, to mirror it everywhere else before the next booking comes in. Second, an iCal feed between two platforms updates on its own schedule, sometimes every few hours, which is long enough for a night to sell twice in the gap. Third, a guest books directly, by phone or WhatsApp, and that reservation never touches any calendar at all until someone manually blocks the date."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Each OTA keeps its own copy of your calendar. Unless those calendars talk to each other, there is a window where one channel does not know a night was just sold on another. Manual updates and iCal links, which sync on a delay, leave that window wide open."
          },
          {
            "type": "paragraph",
            "text": "In practice, the collision starts in one of three places. First, someone updates availability on one platform's extranet and forgets, or runs out of time, to mirror it everywhere else before the next booking comes in. Second, an iCal feed between two platforms updates on its own schedule, sometimes every few hours, which is long enough for a night to sell twice in the gap. Third, a guest books directly, by phone or WhatsApp, and that reservation never touches any calendar at all until someone manually blocks the date."
          },
          {
            "type": "list",
            "items": [
              "Manual calendar updates are slow and easy to forget",
              "iCal imports can lag by hours, long enough to oversell",
              "Direct and offline bookings often skip the calendar entirely",
              "The more channels you add, the higher the collision risk"
            ],
            "ordered": false
          }
        ],
        "title": "Why double bookings happen"
      },
      {
        "paragraphs": [
          "The visible cost is the cancellation penalty most OTAs charge when a host cancels a confirmed reservation. The less visible cost is what happens after. A cancelled booking can knock your listing down in search ranking, sometimes for weeks. A guest who has to be relocated or refunded at the last minute is unlikely to leave a five-star review, even if you handle it well. And if it happens more than once, you start second-guessing every new booking notification instead of trusting the system to hold.",
          "For a single property, this is an occasional headache. For an operator running five, ten or twenty units across multiple channels, the odds of a collision on any given week climb fast, and the time spent manually checking and re-checking calendars becomes a job in itself."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The visible cost is the cancellation penalty most OTAs charge when a host cancels a confirmed reservation. The less visible cost is what happens after. A cancelled booking can knock your listing down in search ranking, sometimes for weeks. A guest who has to be relocated or refunded at the last minute is unlikely to leave a five-star review, even if you handle it well. And if it happens more than once, you start second-guessing every new booking notification instead of trusting the system to hold."
          },
          {
            "type": "paragraph",
            "text": "For a single property, this is an occasional headache. For an operator running five, ten or twenty units across multiple channels, the odds of a collision on any given week climb fast, and the time spent manually checking and re-checking calendars becomes a job in itself."
          }
        ],
        "title": "What a double booking actually costs you"
      },
      {
        "paragraphs": [
          "Picture a weekend in a hill-station town during peak season. An operator managing six villas gets a booking on Airbnb for a two-bedroom unit, Friday to Sunday. Ten minutes later, a repeat guest messages the same operator directly on WhatsApp asking to book the same villa for an overlapping Saturday night, because they saw it was open on the operator's website last week. The operator, mid-conversation with a housekeeping vendor about a separate property, says yes and plans to block the calendar after lunch. Lunch turns into a maintenance call, and by the time the calendar gets updated, a Booking.com guest has already confirmed the same Saturday night through a listing that still showed it as open.",
          'None of the three people involved, the operator or either guest, did anything wrong by their own account. The Airbnb guest booked a listing that was available when they looked. The direct guest booked a villa the operator personally confirmed. The Booking.com guest booked a night the calendar still showed as free. The failure was entirely in the gap between "confirmed" and "reflected everywhere," and that gap is exactly what a fragmented, manually updated calendar creates.'
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Picture a weekend in a hill-station town during peak season. An operator managing six villas gets a booking on Airbnb for a two-bedroom unit, Friday to Sunday. Ten minutes later, a repeat guest messages the same operator directly on WhatsApp asking to book the same villa for an overlapping Saturday night, because they saw it was open on the operator's website last week. The operator, mid-conversation with a housekeeping vendor about a separate property, says yes and plans to block the calendar after lunch. Lunch turns into a maintenance call, and by the time the calendar gets updated, a Booking.com guest has already confirmed the same Saturday night through a listing that still showed it as open."
          },
          {
            "type": "paragraph",
            "text": 'None of the three people involved, the operator or either guest, did anything wrong by their own account. The Airbnb guest booked a listing that was available when they looked. The direct guest booked a villa the operator personally confirmed. The Booking.com guest booked a night the calendar still showed as free. The failure was entirely in the gap between "confirmed" and "reflected everywhere," and that gap is exactly what a fragmented, manually updated calendar creates.'
          }
        ],
        "title": "A day this plays out on, in practice"
      },
      {
        "paragraphs": [
          "A channel manager keeps one master calendar and pushes changes out to every connected OTA. When a night sells on Booking.com, that update syncs to Airbnb, Agoda and the rest, closing the window that manual updates and delayed iCal links leave open. You stop checking five different extranets and start trusting one dashboard.",
          "With Simplified Management, your availability, rates and reservations sync across your connected channels from one dashboard, so you can keep the same night from being sold twice. Instead of logging into each OTA's own back end to block a date, you make the change once and it carries through to every channel that property is listed on. In the scenario above, the moment the direct booking is logged into the same system, that villa closes out on every connected OTA at once, rather than staying open on channels the operator has not personally touched yet."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "A channel manager keeps one master calendar and pushes changes out to every connected OTA. When a night sells on Booking.com, that update syncs to Airbnb, Agoda and the rest, closing the window that manual updates and delayed iCal links leave open. You stop checking five different extranets and start trusting one dashboard."
          },
          {
            "type": "paragraph",
            "text": "With Simplified Management, your availability, rates and reservations sync across your connected channels from one dashboard, so you can keep the same night from being sold twice. Instead of logging into each OTA's own back end to block a date, you make the change once and it carries through to every channel that property is listed on. In the scenario above, the moment the direct booking is logged into the same system, that villa closes out on every connected OTA at once, rather than staying open on channels the operator has not personally touched yet."
          }
        ],
        "title": "The fix: two-way channel sync"
      },
      {
        "paragraphs": [
          "Sync alone will not save you if the underlying process is still loose. A few habits make the difference between a channel manager that quietly does its job and one that still leaves room for error."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Sync alone will not save you if the underlying process is still loose. A few habits make the difference between a channel manager that quietly does its job and one that still leaves room for error."
          },
          {
            "type": "list",
            "items": [
              "Block maintenance days and owner stays on the master calendar the moment you know about them, not the night before",
              "Route direct and offline bookings through the same system as OTA bookings, rather than tracking them separately",
              "Assign one person per property (or per shift, if you run a team) as the source of truth for calendar changes",
              "Check sync status after any period of patchy internet or a platform outage, rather than assuming it caught up on its own"
            ],
            "ordered": false
          }
        ],
        "title": "Building a routine around it"
      },
      {
        "paragraphs": [],
        "blocks": [
          {
            "type": "list",
            "items": [
              "True two-way sync (not delayed iCal)",
              "Coverage of the OTAs your guests actually use, including MakeMyTrip and Goibibo for India",
              "A single master calendar that drives all distribution",
              "Clear visibility into which channel a booking came from, so you can trace issues back to the source"
            ],
            "ordered": false
          }
        ],
        "title": "What to look for in a channel manager"
      },
      {
        "paragraphs": [
          "It is worth being honest about the limits here too. Two-way sync closes the gap between channels, but it depends on every change actually being entered into the system in the first place. A booking taken over the phone and never logged anywhere still creates the same risk it always did, sync or no sync. A channel manager reduces the number of places a mistake can happen; it does not remove the need for someone to actually enter the booking.",
          "The same goes for new channels added later. If a property gets listed on a new platform outside the normal setup process, perhaps by a team member trying to expand reach quickly, and that listing is never connected to the same sync, it sits outside the safety net entirely. The channel manager only protects what it is actually connected to."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "It is worth being honest about the limits here too. Two-way sync closes the gap between channels, but it depends on every change actually being entered into the system in the first place. A booking taken over the phone and never logged anywhere still creates the same risk it always did, sync or no sync. A channel manager reduces the number of places a mistake can happen; it does not remove the need for someone to actually enter the booking."
          },
          {
            "type": "paragraph",
            "text": "The same goes for new channels added later. If a property gets listed on a new platform outside the normal setup process, perhaps by a team member trying to expand reach quickly, and that listing is never connected to the same sync, it sits outside the safety net entirely. The channel manager only protects what it is actually connected to."
          }
        ],
        "title": "What sync does not solve on its own"
      },
      {
        "paragraphs": [
          "Operators who get this right tend to describe the same shift: they stop opening five separate apps every morning to sanity-check the calendar, because they trust the one dashboard reflects reality. New guest inquiries get answered faster, because there is no need to cross-check availability against three other tabs first. And when a double booking does happen, which even a well-synced setup cannot promise never happens given the direct-booking gap above, it is rare enough that it gets treated as an exception worth investigating, not a routine cost of doing business.",
          "None of this removes the need for good operational habits. But it does remove the single biggest cause of double bookings: a calendar that only tells part of the story to only some of your channels."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Operators who get this right tend to describe the same shift: they stop opening five separate apps every morning to sanity-check the calendar, because they trust the one dashboard reflects reality. New guest inquiries get answered faster, because there is no need to cross-check availability against three other tabs first. And when a double booking does happen, which even a well-synced setup cannot promise never happens given the direct-booking gap above, it is rare enough that it gets treated as an exception worth investigating, not a routine cost of doing business."
          },
          {
            "type": "paragraph",
            "text": "None of this removes the need for good operational habits. But it does remove the single biggest cause of double bookings: a calendar that only tells part of the story to only some of your channels."
          }
        ],
        "title": "What good looks like after a few months"
      }
    ],
    "title": "How to stop double bookings across Airbnb and Booking.com",
    "date": "20 June 2026"
  },
  {
    "readTime": "5 min read",
    "summary": "PMS, channel manager, booking engine: the terms get mixed up. Here is a plain-English guide to what each one does and why you need both.",
    "category": "Guides",
    "slug": "channel-manager-vs-pms",
    "sourceUrl": "https://www.simplifiedmanagement.in/blog/channel-manager-vs-pms",
    "sections": [
      {
        "paragraphs": [
          "If you are shopping for property software, you have probably seen PMS and channel manager used almost interchangeably. They are not the same thing, and understanding the difference helps you buy the right tool instead of paying twice for overlapping features, or worse, buying one when you actually need both."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "If you are shopping for property software, you have probably seen PMS and channel manager used almost interchangeably. They are not the same thing, and understanding the difference helps you buy the right tool instead of paying twice for overlapping features, or worse, buying one when you actually need both."
          }
        ],
        "title": ""
      },
      {
        "paragraphs": [
          "A property management system (PMS) is your operational control room. It handles reservations, guests, housekeeping tasks, staff, payments and reporting for your whole portfolio in one place. If you think about everything that happens between a guest confirming a booking and checking out, most of it lives inside the PMS: who is assigned to clean the room, what the guest's check-in time is, whether the deposit has been collected, and what the property earned that month.",
          "For a single homestay run by its owner, a PMS might feel like overkill. For anyone managing multiple properties, or managing on behalf of owners who expect a report at month end, it becomes the backbone that keeps operations from running on memory and WhatsApp threads."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "A property management system (PMS) is your operational control room. It handles reservations, guests, housekeeping tasks, staff, payments and reporting for your whole portfolio in one place. If you think about everything that happens between a guest confirming a booking and checking out, most of it lives inside the PMS: who is assigned to clean the room, what the guest's check-in time is, whether the deposit has been collected, and what the property earned that month."
          },
          {
            "type": "paragraph",
            "text": "For a single homestay run by its owner, a PMS might feel like overkill. For anyone managing multiple properties, or managing on behalf of owners who expect a report at month end, it becomes the backbone that keeps operations from running on memory and WhatsApp threads."
          }
        ],
        "title": "What a PMS does"
      },
      {
        "paragraphs": [
          "A channel manager is your distribution engine. It connects your listings to OTAs like Airbnb, Booking.com and Agoda, and keeps availability, rates and bookings synced across all of them. Its job stops at the calendar and the rate sheet. It does not care whether a room has been cleaned, or whether a guest called about a late check-out. It cares that the eight nights you sold on one channel are blocked everywhere else, and that the rate you set for the weekend shows up consistently across platforms.",
          "Without a channel manager, keeping calendars aligned across several OTAs by hand means logging into each platform's extranet separately, every time something changes. That is workable with one property on two channels. It stops being workable once you are running several properties across five or more channels."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "A channel manager is your distribution engine. It connects your listings to OTAs like Airbnb, Booking.com and Agoda, and keeps availability, rates and bookings synced across all of them. Its job stops at the calendar and the rate sheet. It does not care whether a room has been cleaned, or whether a guest called about a late check-out. It cares that the eight nights you sold on one channel are blocked everywhere else, and that the rate you set for the weekend shows up consistently across platforms."
          },
          {
            "type": "paragraph",
            "text": "Without a channel manager, keeping calendars aligned across several OTAs by hand means logging into each platform's extranet separately, every time something changes. That is workable with one property on two channels. It stops being workable once you are running several properties across five or more channels."
          }
        ],
        "title": "What a channel manager does"
      },
      {
        "paragraphs": [
          "Part of the reason the two terms get blurred is that some tools genuinely do both, and vendors market the combined product under whichever name is more familiar to the buyer. Another part is that both systems touch the booking, just at different points: the channel manager captures that a booking happened and where it came from, and the PMS takes over from there to manage the stay itself.",
          "A booking engine adds a third layer to the confusion, since it is sometimes bundled into the same conversation. A booking engine is the tool that lets guests book directly through your own website, without going through an OTA at all. It is neither a PMS nor a channel manager on its own, but a direct booking still needs to land in the same calendar as everything else, which is exactly where a channel manager and PMS working together matter, so a website booking closes out availability on Airbnb and Booking.com just as reliably as an OTA booking would."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Part of the reason the two terms get blurred is that some tools genuinely do both, and vendors market the combined product under whichever name is more familiar to the buyer. Another part is that both systems touch the booking, just at different points: the channel manager captures that a booking happened and where it came from, and the PMS takes over from there to manage the stay itself."
          },
          {
            "type": "paragraph",
            "text": "A booking engine adds a third layer to the confusion, since it is sometimes bundled into the same conversation. A booking engine is the tool that lets guests book directly through your own website, without going through an OTA at all. It is neither a PMS nor a channel manager on its own, but a direct booking still needs to land in the same calendar as everything else, which is exactly where a channel manager and PMS working together matter, so a website booking closes out availability on Airbnb and Booking.com just as reliably as an OTA booking would."
          }
        ],
        "title": "Where the confusion comes from"
      },
      {
        "paragraphs": [
          'For someone running a single homestay, the gap between "just a channel manager" and "PMS plus channel manager" might not be obvious day to day. There is one calendar to watch, one set of guests to message, and not much staff coordination to speak of. The moment a second or third property enters the picture, that changes. Now there is a cleaning schedule to coordinate across properties, multiple staff members who need to know which room they are responsible for on a given day, and an owner or investor, sometimes several, who expects a clear accounting of what each property earned.',
          "This is the point where relying on a channel manager alone starts to show its limits. It will keep your calendars in sync, which matters, but it has nothing to say about who cleaned unit 4B on Tuesday, whether the linen order went out, or what unit 4B's owner is owed for the month. Those questions live entirely on the PMS side, and without one, they end up living in someone's notebook or a side spreadsheet that nobody else can see."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": 'For someone running a single homestay, the gap between "just a channel manager" and "PMS plus channel manager" might not be obvious day to day. There is one calendar to watch, one set of guests to message, and not much staff coordination to speak of. The moment a second or third property enters the picture, that changes. Now there is a cleaning schedule to coordinate across properties, multiple staff members who need to know which room they are responsible for on a given day, and an owner or investor, sometimes several, who expects a clear accounting of what each property earned.'
          },
          {
            "type": "paragraph",
            "text": "This is the point where relying on a channel manager alone starts to show its limits. It will keep your calendars in sync, which matters, but it has nothing to say about who cleaned unit 4B on Tuesday, whether the linen order went out, or what unit 4B's owner is owed for the month. Those questions live entirely on the PMS side, and without one, they end up living in someone's notebook or a side spreadsheet that nobody else can see."
          }
        ],
        "title": "What this looks like for a small portfolio versus a larger one"
      },
      {
        "paragraphs": [
          "On their own, each solves half the problem. A channel manager with no PMS behind it tells you a booking exists but gives you nowhere to track housekeeping, staff assignments or owner payouts. A PMS with no channel manager leaves you updating five OTA calendars by hand, with all the double-booking risk that comes with it.",
          "Together, they let you run operations and distribution from a single source of truth, which is exactly how Simplified Management is built: PMS and channel manager in one dashboard, so a booking that comes in through any connected channel flows straight into the same operational view your team already works from."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "On their own, each solves half the problem. A channel manager with no PMS behind it tells you a booking exists but gives you nowhere to track housekeeping, staff assignments or owner payouts. A PMS with no channel manager leaves you updating five OTA calendars by hand, with all the double-booking risk that comes with it."
          },
          {
            "type": "paragraph",
            "text": "Together, they let you run operations and distribution from a single source of truth, which is exactly how Simplified Management is built: PMS and channel manager in one dashboard, so a booking that comes in through any connected channel flows straight into the same operational view your team already works from."
          },
          {
            "type": "list",
            "items": [
              "PMS: run day-to-day operations, from reservations to housekeeping to staff and reporting",
              "Channel manager: distribute listings and sync availability and rates across OTAs",
              "One combined platform: no data silos, no double entry, one calendar that both sides of the business trust"
            ],
            "ordered": false
          }
        ],
        "title": "Why you want both"
      },
      {
        "paragraphs": [
          "The most common failure mode with separate tools is not that either one breaks, it is that they drift apart quietly. A booking lands through the channel manager, and someone has to remember to key it into the PMS for housekeeping and staff to see it. Miss that step during a busy week and a room does not get cleaned before the next guest arrives, not because the calendar was wrong, but because the two systems never actually talked to each other, a person had to be the bridge, and people are busiest exactly when this kind of manual bridging is most likely to get missed.",
          "That is the practical argument for one platform over two separate ones stitched together with manual re-entry: not that the individual tools are worse, but that every manual handoff between them is a place where a booking can arrive on the calendar and never make it to the team actually responsible for the stay."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The most common failure mode with separate tools is not that either one breaks, it is that they drift apart quietly. A booking lands through the channel manager, and someone has to remember to key it into the PMS for housekeeping and staff to see it. Miss that step during a busy week and a room does not get cleaned before the next guest arrives, not because the calendar was wrong, but because the two systems never actually talked to each other, a person had to be the bridge, and people are busiest exactly when this kind of manual bridging is most likely to get missed."
          },
          {
            "type": "paragraph",
            "text": "That is the practical argument for one platform over two separate ones stitched together with manual re-entry: not that the individual tools are worse, but that every manual handoff between them is a place where a booking can arrive on the calendar and never make it to the team actually responsible for the stay."
          }
        ],
        "title": "What runs on data silos in practice"
      },
      {
        "paragraphs": [
          "If you are choosing between tools, a few direct questions tend to separate a genuine combined platform from two products marketed together under one name.",
          "If you are evaluating tools, the practical test is simple: ask what happens to a booking after it lands. If the answer stops at it shows up in your calendar, you are looking at a channel manager. If it walks you through housekeeping, staff tasks and payout reporting too, you are looking at a PMS, or a platform that combines both."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "If you are choosing between tools, a few direct questions tend to separate a genuine combined platform from two products marketed together under one name."
          },
          {
            "type": "list",
            "items": [
              "Does a booking made on any connected OTA automatically create the housekeeping and staff tasks tied to that stay?",
              "Can an owner or partner see a payout statement without someone manually pulling numbers from two different systems?",
              "If a booking is cancelled on the OTA side, does that update flow through to staff schedules and reporting without a second manual step?"
            ],
            "ordered": false
          },
          {
            "type": "paragraph",
            "text": "If you are evaluating tools, the practical test is simple: ask what happens to a booking after it lands. If the answer stops at it shows up in your calendar, you are looking at a channel manager. If it walks you through housekeeping, staff tasks and payout reporting too, you are looking at a PMS, or a platform that combines both."
          }
        ],
        "title": "Questions worth asking before you buy"
      }
    ],
    "title": "Channel manager vs PMS: what is the difference?",
    "date": "14 June 2026"
  },
  {
    "readTime": "6 min read",
    "summary": "From Airbnb and Booking.com to MakeMyTrip and Goibibo, here is how to build an OTA distribution strategy for the Indian short-term rental market.",
    "category": "Distribution",
    "slug": "ota-distribution-guide-india",
    "sourceUrl": "https://www.simplifiedmanagement.in/blog/ota-distribution-guide-india",
    "sections": [
      {
        "paragraphs": [
          "The Indian short-term rental market has its own mix of channels. Getting distribution right means covering the global OTAs and the domestic platforms your guests actually book on, and doing it in a way that does not turn into a full-time job of logging into separate extranets."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The Indian short-term rental market has its own mix of channels. Getting distribution right means covering the global OTAs and the domestic platforms your guests actually book on, and doing it in a way that does not turn into a full-time job of logging into separate extranets."
          }
        ],
        "title": ""
      },
      {
        "paragraphs": [
          "Indian guests do not book on a single platform the way travellers in some other markets do. A weekend getaway from Mumbai might get booked on Airbnb, a family holiday to Goa might come through MakeMyTrip, and a business traveller might book direct on Booking.com. Building a distribution strategy for the Indian market means recognising that spread rather than betting everything on one channel."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Indian guests do not book on a single platform the way travellers in some other markets do. A weekend getaway from Mumbai might get booked on Airbnb, a family holiday to Goa might come through MakeMyTrip, and a business traveller might book direct on Booking.com. Building a distribution strategy for the Indian market means recognising that spread rather than betting everything on one channel."
          },
          {
            "type": "list",
            "items": [
              "Global: Airbnb, Booking.com, Agoda, Expedia, Vrbo",
              "Domestic: MakeMyTrip and Goibibo, which carry real weight for Indian leisure travel"
            ],
            "ordered": false
          }
        ],
        "title": "The channels that matter in India"
      },
      {
        "paragraphs": [
          "Global OTAs tend to bring in international travellers and a segment of urban Indian travellers who default to platforms they already use for other travel. Domestic OTAs bring a different guest profile, often booking closer to the travel date, more price-sensitive, and more likely to call the property directly with questions before or after booking. A distribution strategy that only covers global platforms misses a meaningful share of demand that domestic OTAs capture on their own.",
          "Premium villa platforms serve yet another guest: someone booking a larger group stay, often for a celebration or extended family trip, who is comparing curated listings rather than searching broadly. If your portfolio includes villas or larger properties, listing there in addition to the mainstream OTAs widens the pool without cannibalising your existing channels."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Global OTAs tend to bring in international travellers and a segment of urban Indian travellers who default to platforms they already use for other travel. Domestic OTAs bring a different guest profile, often booking closer to the travel date, more price-sensitive, and more likely to call the property directly with questions before or after booking. A distribution strategy that only covers global platforms misses a meaningful share of demand that domestic OTAs capture on their own."
          },
          {
            "type": "paragraph",
            "text": "Premium villa platforms serve yet another guest: someone booking a larger group stay, often for a celebration or extended family trip, who is comparing curated listings rather than searching broadly. If your portfolio includes villas or larger properties, listing there in addition to the mainstream OTAs widens the pool without cannibalising your existing channels."
          }
        ],
        "title": "Global versus domestic: different guests, different expectations"
      },
      {
        "paragraphs": [
          "It helps to think about the booking journey rather than the platform in isolation. A family planning a Goa trip might start on Google, compare a handful of villas across two or three OTAs, check reviews on whichever platform shows the most, and finally book on whichever one offered the clearest cancellation policy or the better price that day. A business traveller heading to a smaller city for a wedding might book far closer to the date, often through whichever domestic platform their travel agent or company account defaults to. Neither guest is loyal to a platform; they are loyal to whichever listing answers their questions fastest with the least friction.",
          "That means the same property, with the same amenities and the same rate intent, needs to show up consistently across every channel a guest might land on. A listing that looks complete and competitively priced on Airbnb but has stale photos and a mismatched rate on a domestic platform is quietly losing bookings to competitors who kept both listings current."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "It helps to think about the booking journey rather than the platform in isolation. A family planning a Goa trip might start on Google, compare a handful of villas across two or three OTAs, check reviews on whichever platform shows the most, and finally book on whichever one offered the clearest cancellation policy or the better price that day. A business traveller heading to a smaller city for a wedding might book far closer to the date, often through whichever domestic platform their travel agent or company account defaults to. Neither guest is loyal to a platform; they are loyal to whichever listing answers their questions fastest with the least friction."
          },
          {
            "type": "paragraph",
            "text": "That means the same property, with the same amenities and the same rate intent, needs to show up consistently across every channel a guest might land on. A listing that looks complete and competitively priced on Airbnb but has stale photos and a mismatched rate on a domestic platform is quietly losing bookings to competitors who kept both listings current."
          }
        ],
        "title": "How guests actually shop across these channels"
      },
      {
        "paragraphs": [
          "The more channels you list on, the more bookings you capture, but only if availability stays accurate everywhere. Wide distribution without reliable sync is how a property ends up double-booked on a long weekend, exactly when demand and rates are highest and the cost of getting it wrong is worst. Cross-channel sync is what makes wide distribution safer: a night sold on one platform gets closed out everywhere else, without someone having to remember to do it by hand.",
          "This is where operators sometimes talk themselves out of adding a channel that would otherwise bring real bookings, because they are worried about the operational overhead of one more calendar to watch. That worry is legitimate if the calendars are being managed by hand. It mostly disappears once every channel reads from and writes to the same master calendar, at which point adding a channel is a distribution decision rather than an operations risk."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The more channels you list on, the more bookings you capture, but only if availability stays accurate everywhere. Wide distribution without reliable sync is how a property ends up double-booked on a long weekend, exactly when demand and rates are highest and the cost of getting it wrong is worst. Cross-channel sync is what makes wide distribution safer: a night sold on one platform gets closed out everywhere else, without someone having to remember to do it by hand."
          },
          {
            "type": "paragraph",
            "text": "This is where operators sometimes talk themselves out of adding a channel that would otherwise bring real bookings, because they are worried about the operational overhead of one more calendar to watch. That worry is legitimate if the calendars are being managed by hand. It mostly disappears once every channel reads from and writes to the same master calendar, at which point adding a channel is a distribution decision rather than an operations risk."
          }
        ],
        "title": "Distribute widely, oversell less"
      },
      {
        "paragraphs": [
          "Centralized rate control lets you set and adjust pricing across every channel from one place, so you spend less time fighting rate parity issues by hand. Rate parity matters more in India than it might seem at first glance: guests frequently price-check the same property across two or three OTAs before booking, and a mismatch, even a small one, can push a guest to whichever channel looks cheaper, cutting into your margin on that booking.",
          "Seasonal and weekend demand in Indian leisure markets, hill stations, beach towns, and weekend-drive destinations near major cities in particular, swings hard enough that pricing needs to move with it. Doing that across five or more channel extranets by hand is where rate parity mistakes creep in."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Centralized rate control lets you set and adjust pricing across every channel from one place, so you spend less time fighting rate parity issues by hand. Rate parity matters more in India than it might seem at first glance: guests frequently price-check the same property across two or three OTAs before booking, and a mismatch, even a small one, can push a guest to whichever channel looks cheaper, cutting into your margin on that booking."
          },
          {
            "type": "paragraph",
            "text": "Seasonal and weekend demand in Indian leisure markets, hill stations, beach towns, and weekend-drive destinations near major cities in particular, swings hard enough that pricing needs to move with it. Doing that across five or more channel extranets by hand is where rate parity mistakes creep in."
          }
        ],
        "title": "Price with intent"
      },
      {
        "paragraphs": [
          "Centralized rate control means you set a rate once in one place, and that change applies across every connected channel, rather than editing five separate extranets one at a time. It is worth being precise about what that does and does not mean: it removes the repetitive manual work of updating each platform separately, it does not turn pricing into something that adjusts itself. You still decide when a rate changes and by how much; the platform's job is making sure that decision only has to be entered once."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Centralized rate control means you set a rate once in one place, and that change applies across every connected channel, rather than editing five separate extranets one at a time. It is worth being precise about what that does and does not mean: it removes the repetitive manual work of updating each platform separately, it does not turn pricing into something that adjusts itself. You still decide when a rate changes and by how much; the platform's job is making sure that decision only has to be entered once."
          }
        ],
        "title": "What centralized rate control means in practice"
      },
      {
        "paragraphs": [
          "Beyond picking which platforms to list on, it helps to think in terms of a calendar of channel activity rather than a static list set once and forgotten. Domestic platforms often run their own promotional periods tied to Indian travel seasons, long weekends, festival calendars, school holiday windows, that global OTAs do not always mirror on the same dates. Keeping half an eye on what each platform is pushing that month, and making sure your listings are positioned to catch that traffic, tends to matter more for domestic channels than for the global ones, where demand patterns are steadier.",
          "This does not need to be a heavy exercise. For most portfolios, checking in on channel-specific activity once a month, alongside the routine of reviewing rates, is enough to catch the moments worth leaning into a particular platform a little harder."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Beyond picking which platforms to list on, it helps to think in terms of a calendar of channel activity rather than a static list set once and forgotten. Domestic platforms often run their own promotional periods tied to Indian travel seasons, long weekends, festival calendars, school holiday windows, that global OTAs do not always mirror on the same dates. Keeping half an eye on what each platform is pushing that month, and making sure your listings are positioned to catch that traffic, tends to matter more for domestic channels than for the global ones, where demand patterns are steadier."
          },
          {
            "type": "paragraph",
            "text": "This does not need to be a heavy exercise. For most portfolios, checking in on channel-specific activity once a month, alongside the routine of reviewing rates, is enough to catch the moments worth leaning into a particular platform a little harder."
          }
        ],
        "title": "Building a channel calendar, not just a channel list"
      },
      {
        "paragraphs": [
          "Operators new to multi-channel distribution sometimes try to list on every available platform in the same week, which tends to create more setup work than it is worth before the calendar and content are actually ready. A steadier approach is to launch on one global platform and one domestic platform first, get comfortable with how bookings, guest messages and payouts flow through the operational side, and only then add the next channel. Each additional channel should be a deliberate step once the last one is running smoothly, not a batch of signups done in a single afternoon.",
          "This also gives you a cleaner way to judge whether a channel is worth keeping. A platform added in isolation, with its own launch date and its own baseline, is much easier to evaluate for actual booking volume than one lumped into a mass rollout where it is hard to tell which channel is driving which result."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Operators new to multi-channel distribution sometimes try to list on every available platform in the same week, which tends to create more setup work than it is worth before the calendar and content are actually ready. A steadier approach is to launch on one global platform and one domestic platform first, get comfortable with how bookings, guest messages and payouts flow through the operational side, and only then add the next channel. Each additional channel should be a deliberate step once the last one is running smoothly, not a batch of signups done in a single afternoon."
          },
          {
            "type": "paragraph",
            "text": "This also gives you a cleaner way to judge whether a channel is worth keeping. A platform added in isolation, with its own launch date and its own baseline, is much easier to evaluate for actual booking volume than one lumped into a mass rollout where it is hard to tell which channel is driving which result."
          }
        ],
        "title": "Sequencing a rollout instead of listing everywhere at once"
      },
      {
        "paragraphs": [
          "Distribution strategy is not only about which platforms you are on, it is also about whether the listing itself holds up on each one. Photos, amenity lists, house rules and cancellation policies all need to say the same thing across every channel a guest might compare. A property described as having a private pool on one platform and no mention of it on another does not just look inconsistent, it actively costs bookings on whichever platform undersells the property relative to what a guest can see elsewhere."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Distribution strategy is not only about which platforms you are on, it is also about whether the listing itself holds up on each one. Photos, amenity lists, house rules and cancellation policies all need to say the same thing across every channel a guest might compare. A property described as having a private pool on one platform and no mention of it on another does not just look inconsistent, it actively costs bookings on whichever platform undersells the property relative to what a guest can see elsewhere."
          },
          {
            "type": "list",
            "items": [
              "Keep photos current across every channel, not just the one you update most often",
              "Match amenity lists and house rules so a guest comparing two platforms sees the same property",
              "Review each listing after any renovation or amenity change, not just the flagship channel"
            ],
            "ordered": false
          }
        ],
        "title": "Keeping listing content consistent across channels"
      },
      {
        "paragraphs": [
          "Simplified Management connects to 8 major OTAs, including the leading Indian platforms, and syncs everything from a single dashboard, so widening your distribution does not mean widening the amount of manual work behind it."
        ],
        "blocks": [
          {
            "type": "list",
            "items": [
              "Start with the global OTAs and at least one major domestic platform to cover both traveller profiles",
              "Add premium or curated platforms only if your property type fits that guest expectation",
              "Keep rates aligned across every channel to avoid pushing bookings to whichever platform looks cheapest",
              "Treat channel count as a means to more bookings, not a target in itself; a channel you cannot keep synced is a liability"
            ],
            "ordered": false
          },
          {
            "type": "paragraph",
            "text": "Simplified Management connects to 8 major OTAs, including the leading Indian platforms, and syncs everything from a single dashboard, so widening your distribution does not mean widening the amount of manual work behind it."
          }
        ],
        "title": "Building the distribution mix that fits your portfolio"
      }
    ],
    "title": "A practical guide to OTA distribution for Indian rentals",
    "date": "6 June 2026"
  },
  {
    "readTime": "4 min read",
    "summary": "Co-owned and investor-backed properties make payouts messy. Here is how to automate earnings and expense splits per booking.",
    "category": "Operations",
    "slug": "split-payouts-property-co-owners",
    "sourceUrl": "https://www.simplifiedmanagement.in/blog/split-payouts-property-co-owners",
    "sections": [
      {
        "paragraphs": [
          "When properties are co-owned or backed by investors, every booking raises the same question: who earns what, and who pays for what? Doing this by hand in spreadsheets is slow and error-prone, and it tends to get worse, not better, as the portfolio grows."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "When properties are co-owned or backed by investors, every booking raises the same question: who earns what, and who pays for what? Doing this by hand in spreadsheets is slow and error-prone, and it tends to get worse, not better, as the portfolio grows."
          }
        ],
        "title": ""
      },
      {
        "paragraphs": [
          "A single-owner property is simple: revenue in, expenses out, whatever is left belongs to one person. Co-ownership breaks that simplicity in a few predictable ways. Two family members might own a villa 60/40. An investor might hold a share of a property while a local operator manages it day to day for a management fee plus a smaller cut. A group of friends might jointly own a homestay and expect equal splits regardless of who handled which booking.",
          "These arrangements are common precisely because they make property ownership accessible to people who could not, or would not want to, buy and manage a property alone. A family splitting a villa spreads both the cost and the workload. An investor backing an operator gets exposure to hospitality income without doing the day-to-day work themselves. The arrangement makes financial sense on paper. It only stays pleasant in practice if the accounting behind it is trustworthy, because money and family or business relationships are a combination that does not tolerate ambiguity well.",
          "In a spreadsheet, this usually means a tab per property, formulas that someone has to remember to update whenever a split changes, and a real risk that a booking gets missed, an expense gets attributed to the wrong owner, or a formula breaks silently and nobody notices until an owner asks why the numbers look off."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "A single-owner property is simple: revenue in, expenses out, whatever is left belongs to one person. Co-ownership breaks that simplicity in a few predictable ways. Two family members might own a villa 60/40. An investor might hold a share of a property while a local operator manages it day to day for a management fee plus a smaller cut. A group of friends might jointly own a homestay and expect equal splits regardless of who handled which booking."
          },
          {
            "type": "paragraph",
            "text": "These arrangements are common precisely because they make property ownership accessible to people who could not, or would not want to, buy and manage a property alone. A family splitting a villa spreads both the cost and the workload. An investor backing an operator gets exposure to hospitality income without doing the day-to-day work themselves. The arrangement makes financial sense on paper. It only stays pleasant in practice if the accounting behind it is trustworthy, because money and family or business relationships are a combination that does not tolerate ambiguity well."
          },
          {
            "type": "list",
            "items": [
              "Every booking needs its share calculated separately, based on whatever split that specific property or partner agreement uses",
              "Expenses have to be attributed to the right property and owner, not lumped together across the portfolio",
              "Different partners often have different splits on the same property, for example an equity share plus a separate management fee",
              "Owners want transparent statements they can trust, not a number that just appears at month end with no way to check it"
            ],
            "ordered": false
          },
          {
            "type": "paragraph",
            "text": "In a spreadsheet, this usually means a tab per property, formulas that someone has to remember to update whenever a split changes, and a real risk that a booking gets missed, an expense gets attributed to the wrong owner, or a formula breaks silently and nobody notices until an owner asks why the numbers look off."
          }
        ],
        "title": "The problem with manual splits"
      },
      {
        "paragraphs": [
          "The trouble rarely shows up on the first booking of the month. It shows up two or three months in, when a partner's share was quietly changed after a renegotiation and the old formula never got updated, or when a shared expense, a repair, a linen replacement, a commission fee, gets applied to one owner's column instead of split proportionally. By the time someone catches it, the statement has already gone out, and now the conversation is about a correction rather than a routine report.",
          "That kind of mistake costs more than the money involved. Owners who manage properties through a partner or operator are trusting that partner to get the numbers right without having to audit every line themselves. One statement that does not add up is often enough to make an owner start double-checking everything after that."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The trouble rarely shows up on the first booking of the month. It shows up two or three months in, when a partner's share was quietly changed after a renegotiation and the old formula never got updated, or when a shared expense, a repair, a linen replacement, a commission fee, gets applied to one owner's column instead of split proportionally. By the time someone catches it, the statement has already gone out, and now the conversation is about a correction rather than a routine report."
          },
          {
            "type": "paragraph",
            "text": "That kind of mistake costs more than the money involved. Owners who manage properties through a partner or operator are trusting that partner to get the numbers right without having to audit every line themselves. One statement that does not add up is often enough to make an owner start double-checking everything after that."
          }
        ],
        "title": "Where it breaks down in practice"
      },
      {
        "paragraphs": [
          "Take a three-bedroom villa co-owned by two siblings, 55/45, with a local operator handling day-to-day management for a 15 percent fee off the top. In a given month, the villa books 18 nights across Airbnb, Booking.com and one direct guest, at a mix of rates because of a festival weekend in the middle of the month. There is also a plumbing repair that month, split evenly between the two owners as a shared capital expense rather than an operating cost. Reconstructing that by hand means pulling booking totals from three sources, applying the management fee before anything else, splitting what remains 55/45, then separately tracking the repair outside the regular revenue split so it does not get folded into the wrong column. Any one of those steps done slightly wrong changes what each sibling is actually owed, and neither of them has an easy way to check the arithmetic unless someone shows their work."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Take a three-bedroom villa co-owned by two siblings, 55/45, with a local operator handling day-to-day management for a 15 percent fee off the top. In a given month, the villa books 18 nights across Airbnb, Booking.com and one direct guest, at a mix of rates because of a festival weekend in the middle of the month. There is also a plumbing repair that month, split evenly between the two owners as a shared capital expense rather than an operating cost. Reconstructing that by hand means pulling booking totals from three sources, applying the management fee before anything else, splitting what remains 55/45, then separately tracking the repair outside the regular revenue split so it does not get folded into the wrong column. Any one of those steps done slightly wrong changes what each sibling is actually owed, and neither of them has an easy way to check the arithmetic unless someone shows their work."
          }
        ],
        "title": "A concrete example"
      },
      {
        "paragraphs": [
          "With partner accounts, you allocate properties (or shares of them) to partners once, then earnings and expenses split automatically on every booking, down to each daily payment. There is no month-end scramble to reconcile a spreadsheet against actual reservations, because the split is applied at the point the booking and its expenses are recorded, not retrofitted afterward.",
          "This also makes it straightforward to handle the more layered arrangements: an investor with an equity share, an operator with a management fee, and a fixed cost like a cleaning charge that comes off the top before either party's share is calculated. Once that structure is set up once for a property, it applies consistently to every booking without anyone having to re-check the math."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "With partner accounts, you allocate properties (or shares of them) to partners once, then earnings and expenses split automatically on every booking, down to each daily payment. There is no month-end scramble to reconcile a spreadsheet against actual reservations, because the split is applied at the point the booking and its expenses are recorded, not retrofitted afterward."
          },
          {
            "type": "paragraph",
            "text": "This also makes it straightforward to handle the more layered arrangements: an investor with an equity share, an operator with a management fee, and a fixed cost like a cleaning charge that comes off the top before either party's share is calculated. Once that structure is set up once for a property, it applies consistently to every booking without anyone having to re-check the math."
          },
          {
            "type": "list",
            "items": [
              "Set the split once per property or partner agreement, including any management fees or off-the-top costs",
              "Let earnings and expenses flow through automatically as bookings and costs are recorded",
              "Give each owner a statement they can see for themselves, rather than a number handed down at month end"
            ],
            "ordered": false
          }
        ],
        "title": "Automating partner payouts"
      },
      {
        "paragraphs": [
          "Even a well-run split arrangement will occasionally hit a disagreement, a shared expense one partner feels should not have been split evenly, a booking that came in during a period one partner covered operationally and feels should carry a different weighting. Those conversations go very differently depending on whether both sides can see the same booking-level detail or whether one side is simply relaying a total. A partner who can open a statement and see exactly which bookings and expenses produced their number is arguing about a specific line item. A partner working from a summary figure is arguing about trust, which is a much harder conversation to have productively.",
          "Setting the split structure once, in writing, and having every subsequent statement apply it mechanically also removes a subtler risk: the split quietly drifting over time because nobody wants to raise it. When each statement is generated the same way from the same rule, adjusting that rule later is a deliberate, visible change rather than something that creeps in unnoticed.",
          "Simplified Management handles this natively, so co-owned portfolios stay transparent without the spreadsheet gymnastics, and owners get a statement that reflects what actually happened, booking by booking, rather than a best effort reconstructed after the fact."
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Even a well-run split arrangement will occasionally hit a disagreement, a shared expense one partner feels should not have been split evenly, a booking that came in during a period one partner covered operationally and feels should carry a different weighting. Those conversations go very differently depending on whether both sides can see the same booking-level detail or whether one side is simply relaying a total. A partner who can open a statement and see exactly which bookings and expenses produced their number is arguing about a specific line item. A partner working from a summary figure is arguing about trust, which is a much harder conversation to have productively."
          },
          {
            "type": "paragraph",
            "text": "Setting the split structure once, in writing, and having every subsequent statement apply it mechanically also removes a subtler risk: the split quietly drifting over time because nobody wants to raise it. When each statement is generated the same way from the same rule, adjusting that rule later is a deliberate, visible change rather than something that creeps in unnoticed."
          },
          {
            "type": "paragraph",
            "text": "Simplified Management handles this natively, so co-owned portfolios stay transparent without the spreadsheet gymnastics, and owners get a statement that reflects what actually happened, booking by booking, rather than a best effort reconstructed after the fact."
          }
        ],
        "title": "Handling disagreements before they start"
      }
    ],
    "title": "How to split payouts fairly with property co-owners",
    "date": "28 May 2026"
  }
];
const categories = ["All", "Channel Management", "Guides", "Distribution", "Operations"];
const coverVariants = ["", "calendar", "platform", "turnover"];
function BlogPage() {
  const [category, setCategory] = useState("All");
  const filtered = articles.filter(
    (a) => category === "All" || a.category === category
  );
  return /* @__PURE__ */ jsxs("main", { id: "main", tabIndex: "-1", children: [
    /* @__PURE__ */ jsx(
      PageIntro,
      {
        label: "Blog",
        title: "Playbooks for modern property operators",
        description: "Practical guides on channel management, OTA distribution, and running 10 to 500+ listings without the spreadsheet chaos."
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "container section blog-library", children: [
      /* @__PURE__ */ jsx("div", { className: "blog-filter", "aria-label": "Filter articles by category", children: categories.map((c) => /* @__PURE__ */ jsx(
        Button,
        {
          type: c === category ? "primary" : "default",
          "aria-pressed": c === category,
          onClick: () => setCategory(c),
          children: c
        },
        c
      )) }),
      /* @__PURE__ */ jsxs("p", { className: "article-count", "aria-live": "polite", children: [
        filtered.length,
        " ",
        filtered.length === 1 ? "post" : "posts"
      ] }),
      /* @__PURE__ */ jsx("div", { className: "article-grid", children: filtered.map((a, i) => /* @__PURE__ */ jsx(
        "article",
        {
          className: [
            "article-card",
            "article-card--published",
            coverVariants[i % coverVariants.length] && `article-card--${coverVariants[i % coverVariants.length]}`
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ jsxs("a", { href: `/blog/${a.slug}`, children: [
            /* @__PURE__ */ jsxs("div", { className: "article-cover", children: [
              /* @__PURE__ */ jsx("span", { className: "cover-index", children: String(i + 1).padStart(2, "0") }),
              /* @__PURE__ */ jsx("strong", { children: a.title })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "article-card-copy", children: [
              /* @__PURE__ */ jsx("p", { className: "article-meta", children: a.category }),
              /* @__PURE__ */ jsx("h2", { children: a.title }),
              /* @__PURE__ */ jsx("p", { children: a.summary }),
              /* @__PURE__ */ jsxs("p", { className: "article-meta", children: [
                a.date,
                " · ",
                a.readTime
              ] }),
              /* @__PURE__ */ jsx("span", { className: "quiet-link", children: "Read the post" })
            ] })
          ] })
        },
        a.slug
      )) })
    ] }),
    /* @__PURE__ */ jsx(PageCta, { title: "Start simplifying your operations", description: "From 10 to 500+ listings, automate OTA distribution and partner payouts, and scale your property business." })
  ] });
}
function ArticlePage({ article }) {
  return /* @__PURE__ */ jsxs("main", { id: "main", tabIndex: "-1", children: [
    /* @__PURE__ */ jsxs("section", { className: "container article-heading", children: [
      /* @__PURE__ */ jsx("a", { className: "quiet-link", href: "/blog", children: "All posts" }),
      /* @__PURE__ */ jsxs("p", { className: "eyebrow", children: [
        article.category,
        " · ",
        article.readTime
      ] }),
      /* @__PURE__ */ jsx("h1", { children: article.title }),
      /* @__PURE__ */ jsx("p", { className: "page-lead", children: article.summary }),
      /* @__PURE__ */ jsx("p", { className: "article-byline", children: article.date })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "container article-layout", children: [
      /* @__PURE__ */ jsxs("aside", { children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "IN THIS POST" }),
        /* @__PURE__ */ jsx("nav", { "aria-label": "Article contents", children: article.sections.map((s, i) => s.title && /* @__PURE__ */ jsx("a", { href: `#section-${i + 1}`, children: s.title }, s.title)) })
      ] }),
      /* @__PURE__ */ jsx("article", { className: "article-body", children: article.sections.map((s, i) => /* @__PURE__ */ jsxs("section", { id: `section-${i + 1}`, children: [
        s.title && /* @__PURE__ */ jsx("h2", { children: s.title }),
        s.blocks.map((block, index) => block.type === "paragraph" ? /* @__PURE__ */ jsx("p", { children: block.text }, index) : block.ordered ? /* @__PURE__ */ jsx("ol", { children: block.items.map((item, j) => /* @__PURE__ */ jsx("li", { children: item }, j)) }, index) : /* @__PURE__ */ jsx("ul", { children: block.items.map((item, j) => /* @__PURE__ */ jsx("li", { children: item }, j)) }, index))
      ] }, s.title)) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "container section", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "KEEP EXPLORING" }),
      /* @__PURE__ */ jsx("h2", { children: "Keep reading" }),
      /* @__PURE__ */ jsx("div", { className: "related-articles", children: articles.filter((a) => a.slug !== article.slug).slice(0, 2).map((a) => /* @__PURE__ */ jsxs("a", { href: `/blog/${a.slug}`, children: [
        /* @__PURE__ */ jsx("span", { children: a.category }),
        /* @__PURE__ */ jsx("h3", { children: a.title }),
        /* @__PURE__ */ jsx("p", { children: a.summary }),
        /* @__PURE__ */ jsx("span", { className: "quiet-link", children: "Read the guide" })
      ] }, a.slug)) })
    ] }),
    /* @__PURE__ */ jsx(PageCta, {})
  ] });
}
function ContactPage() {
  return /* @__PURE__ */ jsxs("main", { id: "main", tabIndex: "-1", children: [
    /* @__PURE__ */ jsxs(
      PageIntro,
      {
        label: "Contact",
        title: /* @__PURE__ */ jsxs(Fragment, { children: [
          "Let's talk about",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("em", { children: "your next chapter." })
        ] }),
        description: "Questions about the platform, your channels or your portfolio? Start a conversation with the Simplified Management team.",
        children: [
          /* @__PURE__ */ jsx(Button, { type: "primary", href: "tel:+919824004043", className: "button", children: "Call +91 98240 04043" }),
          /* @__PURE__ */ jsx("a", { className: "quiet-link", href: "mailto:info@simplifiedmanagement.in", children: "Email our team" })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "container contact-information", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "FIND US" }),
        /* @__PURE__ */ jsx("h2", { children: "Pune, India." }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Viman Nagar, Pune",
          /* @__PURE__ */ jsx("br", {}),
          "Maharashtra, India"
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "ALREADY USING THE PLATFORM?" }),
        /* @__PURE__ */ jsx("h3", { children: "Your daily workspace is ready." }),
        /* @__PURE__ */ jsx("p", { children: "Open the app to access your properties, bookings and team workflows." }),
        /* @__PURE__ */ jsx(
          "a",
          {
            className: "quiet-link",
            href: "https://app.simplifiedmanagement.in/login",
            children: "Log in to your account"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "WANT A WALKTHROUGH?" }),
        /* @__PURE__ */ jsx("h3", { children: "See it with your priorities in mind." }),
        /* @__PURE__ */ jsx("p", { children: "Explore the actual product and discuss the right setup for your properties." }),
        /* @__PURE__ */ jsx("a", { className: "quiet-link", href: "/demo", children: "Request Demo" })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Contact, { mode: "contact" })
  ] });
}
function DemoPage() {
  return /* @__PURE__ */ jsxs("main", { id: "main", tabIndex: "-1", children: [
    /* @__PURE__ */ jsx(
      PageIntro,
      {
        label: "Request Demo",
        title: /* @__PURE__ */ jsxs(Fragment, { children: [
          "Your properties.",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("em", { children: "Your personal walkthrough." })
        ] }),
        description: "See the real Simplified Management platform with a conversation centred on your portfolio, your channels and the work you want to simplify.",
        image: "/images/dashboard-overview.png",
        imageAlt: "Actual Simplified Management dashboard with reservations, property totals and activity",
        children: /* @__PURE__ */ jsx(Button, { type: "primary", className: "button", href: "#contact", children: "Request your walkthrough" })
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "container section demo-agenda", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "WHAT WE'LL EXPLORE" }),
        /* @__PURE__ */ jsxs("h2", { children: [
          "Make the walkthrough",
          /* @__PURE__ */ jsx("br", {}),
          "useful to you."
        ] })
      ] }),
      /* @__PURE__ */ jsxs("ol", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { children: "01" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { children: "Your operation" }),
            /* @__PURE__ */ jsx("p", { children: "Tell us about your listings, channels and the tools your team uses today." })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { children: "02" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { children: "Your everyday workflows" }),
            /* @__PURE__ */ jsx("p", { children: "Explore bookings, calendars, partner accounts, mobile screens and the AI Assistant." })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { children: "03" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { children: "Your next steps" }),
            /* @__PURE__ */ jsx("p", { children: "Discuss connections, onboarding requirements and a quote matched to your portfolio." })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Contact, {})
  ] });
}
function NotFoundPage() {
  return /* @__PURE__ */ jsxs("main", { id: "main", tabIndex: "-1", className: "container section missing-page", children: [
    /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "PAGE NOT FOUND" }),
    /* @__PURE__ */ jsxs("h1", { children: [
      "Let's get you",
      /* @__PURE__ */ jsx("br", {}),
      "back on track."
    ] }),
    /* @__PURE__ */ jsx("p", { children: "This address doesn't match a page on our website." }),
    /* @__PURE__ */ jsx(Button, { type: "primary", className: "button", href: "/", children: "Back to home" })
  ] });
}
let serverPath = "/";
const setServerPath = (path) => {
  serverPath = path;
};
const currentPath = () => typeof window === "undefined" ? serverPath : window.location.pathname.replace(/\/$/, "") || "/";
const productJourneys = {
  properties: {
    label: "Property Management Software",
    headline: ["Every property.", "A clearer day."],
    caption: "A day in your portfolio",
    icon: "building",
    accent: "blue",
    steps: [
      ["See the day", "Start with arrivals, departures and reservations.", "Give your team a shared picture of the activity across your properties before the day gets busy."],
      ["Prepare the stay", "Bring guest details and tasks together.", "Follow the work around each reservation so your team knows what needs attention."],
      ["Review performance", "Keep property income and expenses in view.", "Review the business behind your stays alongside the everyday operation."]
    ],
    question: "Can I manage different property types together?",
    answer: "Explore villas, vacation rentals and serviced apartments with our team. Your walkthrough can focus on the property types and portfolio structure you manage."
  },
  channels: {
    label: "Channel Manager",
    headline: ["Your channels.", "Working together."],
    caption: "A connected distribution workflow",
    icon: "link",
    accent: "teal",
    steps: [
      ["Connect listings", "Bring your booking channels into the conversation.", "Review supported connections for the channels you use and confirm the setup each one needs."],
      ["Map your inventory", "Align listings, rooms and rates.", "Discuss how the rooms and properties on each channel correspond to your portfolio."],
      ["Follow bookings", "See reservations through one workflow.", "Use the shared availability view to reduce the effort of switching between channel dashboards."]
    ],
    question: "Are all channel connections the same?",
    answer: "Connection methods and supported updates can vary by channel. Confirm the method, setup requirements and available features for each of your channels during the demo."
  },
  calendar: {
    label: "Calendar Sync",
    headline: ["Every booked night.", "In the same picture."],
    caption: "Follow a reservation through your calendar",
    icon: "calendar",
    accent: "blue",
    steps: [
      ["A booking arrives", "Bring the reservation into your master calendar.", "Keep the booked dates alongside the other stays in your portfolio."],
      ["Availability changes", "Keep connected calendars aligned.", "Availability updates help reduce repeated manual changes and the risk of selling the same night twice."],
      ["Your team prepares", "Use the calendar to see what comes next.", "Follow arrivals, departures and blocked dates while planning your property's day."]
    ],
    question: "How quickly does availability update?",
    answer: "Timing depends on the connection method and the booking channel. Ask the team to demonstrate the update process for your channels and explain any limitations."
  },
  partners: {
    label: "Partner Payouts",
    headline: ["Every booking.", "Every partner’s share."],
    caption: "From booking income to a clearer statement",
    icon: "wallet",
    accent: "peach",
    steps: [
      ["Record the income", "Follow earnings at the booking level.", "Keep the reservation's income connected to the property and partners involved."],
      ["Account for costs", "Bring the expenses into the same view.", "Follow booking expenses before reviewing how income is allocated between partners."],
      ["Review the split", "Make owner statements easier to follow.", "Review each partner's share using the allocation agreed for your business."]
    ],
    question: "Does this automatically send money to owners?",
    answer: "This page describes partner accounting and allocation. Confirm payment execution options, supported payout methods and reconciliation requirements with the team."
  }
};
function Page({ children }) {
  return /* @__PURE__ */ jsx("main", { id: "main", tabIndex: "-1", children });
}
function ProductDetailPage({ path }) {
  const feature = features.find((item) => item.id === productRoutes[path]);
  const journey = productJourneys[feature.id];
  const [selected, setSelected] = useState(0);
  return /* @__PURE__ */ jsxs(Page, { children: [
    /* @__PURE__ */ jsx("section", { className: `product-story-hero product-story-hero--${journey.accent}`, children: /* @__PURE__ */ jsxs("div", { className: "container product-story-grid", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("p", { className: "page-breadcrumb", children: [
          /* @__PURE__ */ jsx("a", { href: "/", children: "Home" }),
          /* @__PURE__ */ jsx("span", { children: "/" }),
          /* @__PURE__ */ jsx("a", { href: "/services", children: "Product" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: journey.label }),
        /* @__PURE__ */ jsxs("h1", { children: [
          journey.headline[0],
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("em", { children: journey.headline[1] })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "page-lead", children: feature.description }),
        /* @__PURE__ */ jsxs("div", { className: "compare-actions", children: [
          /* @__PURE__ */ jsx(Button, { type: "primary", href: "/demo", className: "button", children: "Explore it in a demo" }),
          /* @__PURE__ */ jsx("a", { href: "#workflow", className: "quiet-link", children: "See how it connects" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "journey-illustration", "aria-label": `${journey.label} workflow illustration`, children: [
        /* @__PURE__ */ jsx("div", { className: "journey-central-icon", children: /* @__PURE__ */ jsx(Icon, { name: journey.icon, size: 60 }) }),
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: journey.caption }),
        journey.steps.map(([label, heading], index) => /* @__PURE__ */ jsxs("div", { className: "journey-mini-card", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            "0",
            index + 1
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: label }),
            /* @__PURE__ */ jsx("p", { children: heading })
          ] }),
          /* @__PURE__ */ jsx(Icon, { name: "check", size: 20 })
        ] }, label))
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(SectionAtmosphere, { children: /* @__PURE__ */ jsx("section", { className: "section container", children: /* @__PURE__ */ jsx("div", { className: "detail-benefits", children: feature.points.map((point, index) => /* @__PURE__ */ jsxs(Card, { className: "content-card", children: [
      /* @__PURE__ */ jsxs("span", { className: "eyebrow", children: [
        "0",
        index + 1
      ] }),
      /* @__PURE__ */ jsx("h2", { children: point }),
      /* @__PURE__ */ jsx(Icon, { name: feature.icon, size: 30 })
    ] }, point)) }) }) }),
    /* @__PURE__ */ jsxs("section", { id: "workflow", className: "section container product-workflow", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "ONE CONNECTED WORKFLOW" }),
      /* @__PURE__ */ jsx("h2", { children: journey.caption }),
      /* @__PURE__ */ jsx("div", { className: "journey-switch", role: "group", "aria-label": "Explore workflow steps", children: journey.steps.map(([label], index) => /* @__PURE__ */ jsxs("button", { "aria-pressed": selected === index, "aria-controls": "journey-detail", onClick: () => setSelected(index), children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "0",
          index + 1
        ] }),
        label
      ] }, label)) }),
      /* @__PURE__ */ jsxs("div", { id: "journey-detail", className: "journey-detail", "aria-live": "polite", children: [
        /* @__PURE__ */ jsxs("div", { className: "journey-step-art", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx(Icon, { name: journey.icon, size: 72 }),
          /* @__PURE__ */ jsxs("span", { children: [
            "0",
            selected + 1
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "eyebrow", children: journey.steps[selected][0] }),
          /* @__PURE__ */ jsx("h3", { children: journey.steps[selected][1] }),
          /* @__PURE__ */ jsx("p", { children: journey.steps[selected][2] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("details", { className: "product-question", children: [
        /* @__PURE__ */ jsx("summary", { children: journey.question }),
        /* @__PURE__ */ jsx("p", { children: journey.answer })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "section container detail-next", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "MAKE IT FIT YOUR WORKFLOW" }),
        /* @__PURE__ */ jsx("h2", { children: "Start with the way you work today." })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("p", { children: [
          "Bring your current process, property count and channels to the walkthrough. We’ll show how ",
          feature.label.toLowerCase(),
          " fits into your daily operation and discuss the setup your portfolio needs."
        ] }),
        /* @__PURE__ */ jsx("a", { href: "/integrations", className: "quiet-link", children: "Explore channel connections" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("nav", { className: "container product-related", "aria-label": "Explore related products", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "KEEP EXPLORING" }),
      /* @__PURE__ */ jsx("div", { children: Object.entries(productRoutes).filter(([, id]) => id !== feature.id).map(([href, id]) => /* @__PURE__ */ jsxs("a", { href, children: [
        /* @__PURE__ */ jsx(Icon, { name: productJourneys[id].icon, size: 24 }),
        /* @__PURE__ */ jsx("span", { children: productJourneys[id].label }),
        /* @__PURE__ */ jsx(Icon, { name: "chevron", size: 18 })
      ] }, href)) })
    ] }),
    /* @__PURE__ */ jsx(PageCta, {})
  ] });
}
function InformationPage({ path }) {
  const page = informationPages[path];
  return /* @__PURE__ */ jsxs(Page, { children: [
    /* @__PURE__ */ jsx(PageIntro, { label: page.label, title: page.title, description: page.description, children: /* @__PURE__ */ jsx(Button, { type: "primary", href: "/contact", className: "button", children: "Talk to our team" }) }),
    /* @__PURE__ */ jsx(SectionAtmosphere, { variant: "peach", children: /* @__PURE__ */ jsxs("section", { className: "section container", children: [
      /* @__PURE__ */ jsxs("div", { className: "content-heading", children: [
        /* @__PURE__ */ jsx("h2", { children: page.heading }),
        /* @__PURE__ */ jsx("p", { children: page.introduction })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "content-card-grid", children: page.cards.map(([icon, title, description]) => /* @__PURE__ */ jsxs(Card, { className: "content-card", children: [
        /* @__PURE__ */ jsx(Icon, { name: icon, size: 30 }),
        /* @__PURE__ */ jsx("h3", { children: title }),
        /* @__PURE__ */ jsx("p", { children: description })
      ] }, title)) }),
      page.note && /* @__PURE__ */ jsx("p", { className: "content-note", children: page.note })
    ] }) }),
    path === "/about" && /* @__PURE__ */ jsx("section", { className: "section container team-note", children: /* @__PURE__ */ jsxs("blockquote", { children: [
      /* @__PURE__ */ jsx("p", { children: teamNote }),
      /* @__PURE__ */ jsx("cite", { children: "The Simplified Management team · Pune, India" })
    ] }) }),
    path === "/about" && /* @__PURE__ */ jsxs("section", { id: "leadership", className: "section container leadership", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "LEADERSHIP" }),
      /* @__PURE__ */ jsx("h2", { children: founder.name }),
      /* @__PURE__ */ jsxs("p", { className: "leadership-title", children: [
        founder.title,
        ", Simplified Management"
      ] }),
      /* @__PURE__ */ jsx("p", { children: founder.bio }),
      /* @__PURE__ */ jsxs("p", { className: "leadership-links", children: [
        /* @__PURE__ */ jsx("a", { className: "quiet-link", href: founder.linkedin, target: "_blank", rel: "noopener", children: "LinkedIn" }),
        founder.companies.map(([label, href]) => /* @__PURE__ */ jsx("a", { className: "quiet-link", href, target: "_blank", rel: "noopener noreferrer", children: label }, label))
      ] })
    ] }),
    /* @__PURE__ */ jsx(PageCta, {})
  ] });
}
function LegalPage({ path }) {
  const page = legalPages[path];
  const renderText = (text) => text.split(/((?:info|privacy)@simplifiedmanagement\.in|App Privacy Policy|Privacy Policy|Terms of Use|\n)/).map((part, index) => part.endsWith("@simplifiedmanagement.in") ? /* @__PURE__ */ jsx("a", { className: "quiet-link", href: `mailto:${part}`, children: /* @__PURE__ */ jsx("strong", { children: part }) }, index) : ["App Privacy Policy", "Privacy Policy", "Terms of Use"].includes(part) ? /* @__PURE__ */ jsx("a", { className: "quiet-link", href: part === "App Privacy Policy" ? "/app-privacy" : part === "Terms of Use" ? "/terms" : "/privacy", children: /* @__PURE__ */ jsx("strong", { children: part }) }, index) : part === "\n" ? /* @__PURE__ */ jsx("br", {}, index) : part);
  return /* @__PURE__ */ jsxs(Page, { children: [
    /* @__PURE__ */ jsx(PageIntro, { label: page.label, title: page.title, description: page.description }),
    /* @__PURE__ */ jsxs("section", { className: "section container legal-layout", children: [
      /* @__PURE__ */ jsxs("nav", { "aria-label": `${page.label} contents`, className: "legal-index", children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "ON THIS PAGE" }),
        page.sections.map(([title], index) => /* @__PURE__ */ jsx("a", { href: `#policy-${index}`, children: title }, title)),
        /* @__PURE__ */ jsx("a", { href: "/contact", children: "Contact the team" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "legal-copy", children: [
        page.approved ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs("p", { className: "policy-date", children: [
            "Last updated: ",
            page.lastUpdated
          ] }),
          page.introduction && /* @__PURE__ */ jsxs("p", { children: [
            renderText(page.introduction),
            path === "/privacy" && /* @__PURE__ */ jsxs(Fragment, { children: [
              " ",
              /* @__PURE__ */ jsx("a", { className: "quiet-link", href: "/app-privacy", children: /* @__PURE__ */ jsx("strong", { children: "App Privacy Policy" }) }),
              " instead."
            ] })
          ] })
        ] }) : /* @__PURE__ */ jsxs("div", { className: "policy-draft", children: [
          /* @__PURE__ */ jsx("strong", { children: "Draft · pending approval" }),
          /* @__PURE__ */ jsx("p", { children: "This outline is prepared for the new website. It is not an approved policy or binding agreement. Request the current approved document from our team." })
        ] }),
        page.sections.map(([title, body, items, table], index) => /* @__PURE__ */ jsxs("section", { id: `policy-${index}`, children: [
          /* @__PURE__ */ jsx("h2", { children: title }),
          (Array.isArray(body) ? body : [body]).map((paragraph, j) => /* @__PURE__ */ jsx("p", { children: renderText(paragraph) }, j)),
          items && /* @__PURE__ */ jsx("ul", { children: items.map((item) => /* @__PURE__ */ jsx("li", { children: renderText(item) }, item)) }),
          table && /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("div", { className: "legal-table-wrap", children: /* @__PURE__ */ jsxs("table", { className: "legal-table", children: [
              /* @__PURE__ */ jsx("caption", { className: "legal-table-caption", children: table.caption }),
              table.headers.some(Boolean) && /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: table.headers.map((header) => /* @__PURE__ */ jsx("th", { scope: "col", children: header }, header)) }) }),
              /* @__PURE__ */ jsx("tbody", { children: table.rows.map(([label, value]) => /* @__PURE__ */ jsxs("tr", { children: [
                /* @__PURE__ */ jsx("th", { scope: "row", children: label }),
                /* @__PURE__ */ jsx("td", { children: renderText(value) })
              ] }, label)) })
            ] }) }),
            table.after && /* @__PURE__ */ jsx("p", { children: renderText(table.after) })
          ] })
        ] }, title)),
        !page.approved && /* @__PURE__ */ jsxs("section", { children: [
          /* @__PURE__ */ jsx("h2", { children: "Questions about this document?" }),
          /* @__PURE__ */ jsxs("p", { children: [
            "Contact ",
            /* @__PURE__ */ jsx("a", { className: "quiet-link", href: "mailto:info@simplifiedmanagement.in", children: "info@simplifiedmanagement.in" }),
            " or call ",
            /* @__PURE__ */ jsx("a", { href: "tel:+919824004043", children: "+91 98240 04043" }),
            "."
          ] })
        ] })
      ] })
    ] })
  ] });
}
const initialInputs = { properties: 20, channels: 4, hours: 10, rate: 3500 };
const inputFields = [
  ["properties", "Number of listings"],
  ["channels", "Number of channels / OTAs"],
  ["hours", "Hours / week on manual calendar & booking work"],
  ["rate", "Average nightly rate (₹)"]
];
const money = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
const wholeNumber = (value) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(value));
const nonNegative = (value) => {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : 0;
};
function calculateSavings(values) {
  const hours = 4.33 * nonNegative(values.hours) * 0.7;
  const operations = 250 * hours;
  const revenue = 8 * nonNegative(values.properties) * 0.02 * nonNegative(values.rate);
  return { hours, operations, revenue, total: operations + revenue };
}
function RoiCalculatorPage() {
  const [values, setValues] = useState(initialInputs);
  const result = calculateSavings(values);
  return /* @__PURE__ */ jsxs(Page, { children: [
    /* @__PURE__ */ jsx(PageIntro, { label: "ROI Calculator", title: "See what automation could save you", description: "Enter a few details about your portfolio to estimate the manual hours, operations cost, and revenue you could protect each month. All figures are estimates to help you plan, not a quote." }),
    /* @__PURE__ */ jsx(SectionAtmosphere, { children: /* @__PURE__ */ jsxs("section", { className: "section container calculator-layout", children: [
      /* @__PURE__ */ jsxs("form", { className: "calculator-inputs", onSubmit: (event) => event.preventDefault(), children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Your portfolio" }),
        /* @__PURE__ */ jsx("h2", { children: "Enter your numbers" }),
        /* @__PURE__ */ jsx("p", { children: "Results update live as you type." }),
        inputFields.map(([name, label]) => /* @__PURE__ */ jsxs("label", { htmlFor: `roi-${name}`, children: [
          label,
          /* @__PURE__ */ jsx(Input, { id: `roi-${name}`, type: "number", min: "0", step: "any", inputMode: "numeric", value: values[name], onChange: (event) => setValues((previous) => ({ ...previous, [name]: event.target.value === "" ? "" : nonNegative(event.target.value) })) })
        ] }, name)),
        /* @__PURE__ */ jsx("p", { className: "content-note", children: "Channels are shown for context. More channels usually means more manual sync work, which is captured in your weekly hours above." }),
        /* @__PURE__ */ jsx("button", { type: "button", className: "quiet-link calculator-reset", onClick: () => setValues(initialInputs), children: "Reset assumptions" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "calculator-result", "aria-live": "polite", "aria-atomic": "true", children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Estimated monthly value" }),
        /* @__PURE__ */ jsx("h2", { children: money(Math.round(result.total)) }),
        /* @__PURE__ */ jsx("p", { children: "Combined estimated ops savings and revenue protected each month." }),
        /* @__PURE__ */ jsxs("dl", { children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("dt", { children: [
              "Manual hours saved / month",
              /* @__PURE__ */ jsx("small", { children: "Assuming automation removes about 70% of manual calendar and booking work." })
            ] }),
            /* @__PURE__ */ jsxs("dd", { children: [
              wholeNumber(result.hours),
              " hrs"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("dt", { children: [
              "Operations cost saved / month",
              /* @__PURE__ */ jsx("small", { children: "Hours saved valued at an assumed ₹250/hour of ops time." })
            ] }),
            /* @__PURE__ */ jsx("dd", { children: money(Math.round(result.operations)) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("dt", { children: [
              "Revenue protected / month",
              /* @__PURE__ */ jsx("small", { children: "Avoided losses from double-bookings, based on a small share of monthly bookings at risk." })
            ] }),
            /* @__PURE__ */ jsx("dd", { children: money(Math.round(result.revenue)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "roi-assumptions", children: [
          /* @__PURE__ */ jsx("strong", { children: "Estimates only" }),
          /* @__PURE__ */ jsx("p", { children: "These figures are illustrative estimates based on general assumptions, not a quote or a guarantee of results. Actual savings depend on your listings, channels, rates, and how your team works." }),
          /* @__PURE__ */ jsx("p", { children: "Assumptions used: automation removes about 70% of manual hours, ops time valued at ₹250/hour, roughly 8 bookings per listing per month with about 1% at risk of a double-booking costing 2 nights." })
        ] }),
        /* @__PURE__ */ jsx(Button, { type: "primary", href: "/demo", className: "button", children: "Request a demo" })
      ] })
    ] }) })
  ] });
}
const templates = [
  { name: "Daily property checklist", icon: "building", description: "Track arrivals, departures and the tasks each property needs today.", file: "daily-property-checklist.csv", rows: [["Date", "Property", "Arrival time", "Departure time", "Cleaning status", "Assigned team member", "Notes"], ["", "", "", "", "", "", ""]] },
  { name: "Channel availability review", icon: "calendar", description: "Review channel availability alongside your master calendar before a busy period.", file: "channel-availability-review.csv", rows: [["Review date", "Property", "Stay date", "Master calendar availability", "Channel", "Channel availability", "Mismatch", "Action", "Reviewed by"], ["", "", "", "", "", "", "", "", ""]] },
  { name: "Owner payout worksheet", icon: "wallet", description: "Record booking revenue, costs and the share agreed with each owner.", file: "owner-payout-worksheet.csv", rows: [["Period", "Property", "Booking reference", "Owner", "Booking revenue INR", "Expenses INR", "Owner share percent", "Calculated payout INR", "Paid date", "Notes"], ["", "", "", "", "", "", "", "", "", ""]] }
];
function downloadTemplate(template) {
  const csv = "\uFEFF" + template.rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = template.file;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function ResourcesPage() {
  return /* @__PURE__ */ jsxs(Page, { children: [
    /* @__PURE__ */ jsx(PageIntro, { label: "Free Templates", title: /* @__PURE__ */ jsxs(Fragment, { children: [
      "A little structure. ",
      /* @__PURE__ */ jsx("em", { children: "A smoother day." })
    ] }), description: "Simple worksheets for daily property operations. Download, adapt and use them with your team." }),
    /* @__PURE__ */ jsx(SectionAtmosphere, { variant: "peach", children: /* @__PURE__ */ jsxs("section", { className: "section container", children: [
      /* @__PURE__ */ jsx("div", { className: "content-card-grid", children: templates.map((template) => /* @__PURE__ */ jsxs(Card, { className: "content-card template-card", children: [
        /* @__PURE__ */ jsx(Icon, { name: template.icon, size: 32 }),
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "FREE CSV TEMPLATE" }),
        /* @__PURE__ */ jsx("h2", { children: template.name }),
        /* @__PURE__ */ jsx("p", { children: template.description }),
        /* @__PURE__ */ jsx(Button, { type: "primary", className: "button", onClick: () => downloadTemplate(template), children: "Download template" })
      ] }, template.file)) }),
      /* @__PURE__ */ jsx("p", { className: "content-note", children: "Open these blank CSV worksheets in your preferred spreadsheet app. Fill in values and calculations to suit your workflow; these downloads do not include formulas." })
    ] }) }),
    /* @__PURE__ */ jsx(PageCta, { title: "Ready to connect the whole workflow?" })
  ] });
}
function ComparePage() {
  return /* @__PURE__ */ jsxs(Page, { children: [
    /* @__PURE__ */ jsx(PageIntro, { label: "Compare", title: "Choosing a channel manager for India", description: "If you are evaluating channel managers, it helps to compare the things that actually affect day-to-day operations. Here is how Simplified Management fits, and how it stacks up against tools operators often consider." }),
    /* @__PURE__ */ jsx(SectionAtmosphere, { children: /* @__PURE__ */ jsxs("section", { className: "section container", children: [
      /* @__PURE__ */ jsxs("div", { className: "content-heading", children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Side-by-side" }),
        /* @__PURE__ */ jsx("h2", { children: "Compare Simplified Management" }),
        /* @__PURE__ */ jsx("p", { children: "We keep these comparisons fair and factual. Pick a tool below to see the capabilities operators tell us matter most." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "content-card-grid", children: competitors.map((competitor) => /* @__PURE__ */ jsxs(Card, { className: "content-card", children: [
        /* @__PURE__ */ jsxs("h3", { children: [
          "vs ",
          competitor.name
        ] }),
        /* @__PURE__ */ jsx("p", { children: competitor.description }),
        /* @__PURE__ */ jsx("a", { className: "quiet-link", href: `/compare/${competitor.slug}`, children: "Read comparison" })
      ] }, competitor.slug)) })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "section container detail-next", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Why operators choose us" }),
        /* @__PURE__ */ jsx("h2", { children: "Built for how India operates" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { children: "Many platforms are built for other markets first. Simplified Management is designed around the OTAs, payout structures, and support expectations that matter for operators in India." }),
        /* @__PURE__ */ jsx("ul", { className: "check-list", children: comparisonBenefits.map((benefit) => /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx(Icon, { name: "check", size: 20 }),
          /* @__PURE__ */ jsx("span", { children: benefit })
        ] }, benefit)) })
      ] })
    ] }),
    /* @__PURE__ */ jsx(PageCta, { title: "Start simplifying your operations", description: "From 10 to 500+ listings, automate OTA distribution and partner payouts, and scale your property business." })
  ] });
}
function CompetitorComparisonPage({ path }) {
  const competitor = competitors.find((item) => path === `/compare/${item.slug}`);
  return /* @__PURE__ */ jsxs(Page, { children: [
    /* @__PURE__ */ jsx(PageIntro, { label: "Compare", title: `Simplified Management vs ${competitor.name}`, description: `Both platforms help you manage listings and distribute across OTAs. If you are weighing ${competitor.name} against Simplified Management, this page focuses on the capabilities operators in India tell us matter most.`, children: /* @__PURE__ */ jsx("a", { href: "/compare", className: "quiet-link", children: "All comparisons" }) }),
    /* @__PURE__ */ jsxs("section", { className: "section container", children: [
      /* @__PURE__ */ jsxs("div", { className: "content-heading", children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "A fair comparison" }),
        /* @__PURE__ */ jsx("h2", { children: "What operators tell us matters" }),
        /* @__PURE__ */ jsxs("p", { children: [
          competitor.name,
          " is an established tool used by property operators. Rather than make claims about its roadmap or pricing, we focus here on what Simplified Management offers, so you can line it up against your own evaluation of ",
          competitor.name,
          "."
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          "If you are comparing ",
          competitor.name,
          " with Simplified Management, here is what operators tell us matters."
        ] })
      ] }),
      /* @__PURE__ */ jsx("h2", { children: "What Simplified Management offers" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Use these as a checklist when you evaluate ",
        competitor.name,
        " or any other platform."
      ] }),
      /* @__PURE__ */ jsx("div", { className: "content-card-grid", children: comparisonCapabilities.map(([icon, title, description]) => /* @__PURE__ */ jsxs(Card, { className: "content-card", children: [
        /* @__PURE__ */ jsx(Icon, { name: icon, size: 30 }),
        /* @__PURE__ */ jsx("h3", { children: title }),
        /* @__PURE__ */ jsx("p", { children: description })
      ] }, title)) }),
      /* @__PURE__ */ jsxs("div", { className: "policy-draft comparison-diligence", children: [
        /* @__PURE__ */ jsx("h3", { children: "Do your own diligence" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Every portfolio is different. The best way to compare ",
          competitor.name,
          " and Simplified Management is to see both against your real properties, channels, and payout structure. Request a demo and we will map the platform to how your team actually works."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(PageCta, { title: "Start simplifying your operations", description: "From 10 to 500+ listings, automate OTA distribution and partner payouts, and scale your property business." })
  ] });
}
const pages = {
  "/": HomePage,
  "/services": ProductPage,
  "/solutions": SolutionsPage,
  "/pricing": PricingPage,
  "/integrations": IntegrationsPage,
  "/blog": BlogPage,
  "/contact": ContactPage,
  "/demo": DemoPage,
  "/roi-calculator": RoiCalculatorPage,
  "/resources": ResourcesPage,
  "/compare": ComparePage,
  "/compare/hostaway": CompetitorComparisonPage,
  "/compare/guesty": CompetitorComparisonPage,
  "/compare/lodgify": CompetitorComparisonPage
};
const subscribe = (notify) => {
  window.addEventListener("popstate", notify);
  window.addEventListener("site:navigate", notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener("site:navigate", notify);
  };
};
const snapshot = currentPath;
function App() {
  const path = useSyncExternalStore(subscribe, snapshot, currentPath);
  const article = path.startsWith("/blog/") ? articles.find((a) => path === `/blog/${a.slug}`) : null;
  const Page2 = pages[path] || (productRoutes[path] ? ProductDetailPage : informationPages[path] ? InformationPage : legalPages[path] ? LegalPage : NotFoundPage);
  useEffect(() => {
    const [title, description] = article ? [article.title, article.summary] : pageMetadata[path] || [
      "Page not found",
      "Find your way back to Simplified Management."
    ];
    document.title = `${title} | Simplified Management`;
    document.querySelector('meta[name="description"]').content = description;
    const frame = requestAnimationFrame(() => {
      var _a, _b;
      if (window.location.hash)
        (_a = document.getElementById(decodeURIComponent(window.location.hash.slice(1)))) == null ? void 0 : _a.scrollIntoView();
      else {
        window.scrollTo({ top: 0, behavior: "instant" });
        (_b = document.getElementById("main")) == null ? void 0 : _b.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [path, article]);
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((el) => el.setAttribute("data-revealed", "true"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path, article]);
  function navigate(event) {
    const anchor = event.target.closest("a[href]");
    if (!anchor || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || anchor.target || anchor.hasAttribute("download"))
      return;
    const url = new URL(anchor.href);
    if (url.origin !== window.location.origin || !/^https?:$/.test(url.protocol))
      return;
    const nextPath = url.pathname.replace(/\/$/, "") || "/";
    if (nextPath === path) return;
    event.preventDefault();
    window.history.pushState({}, "", url.pathname + url.search + url.hash);
    window.dispatchEvent(new Event("site:navigate"));
  }
  return /* @__PURE__ */ jsxs("div", { onClick: navigate, children: [
    /* @__PURE__ */ jsx(LogoIntro, {}),
    /* @__PURE__ */ jsx("a", { className: "skip-link", href: "#main", children: "Skip to content" }),
    /* @__PURE__ */ jsx(Header, { path }),
    article ? /* @__PURE__ */ jsx(ArticlePage, { article }, path) : /* @__PURE__ */ jsx(Page2, { path }, path),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
const siteTheme = {
  token: {
    colorPrimary: "#153e75",
    colorInfo: "#153e75",
    colorText: "#182c43",
    colorTextSecondary: "#647386",
    colorBorder: "#e0e7ee",
    borderRadius: 12,
    borderRadiusLG: 20,
    fontFamily: '"DM Sans", sans-serif',
    fontSize: 16,
    controlHeight: 44,
    controlHeightLG: 49
  },
  components: {
    Button: { fontWeight: 600 },
    Card: { headerFontSize: 22 }
  }
};
function render(path) {
  setServerPath(path);
  const cache = createCache();
  const html = renderToString(
    /* @__PURE__ */ jsx(StyleProvider, { cache, children: /* @__PURE__ */ jsx(ConfigProvider, { theme: siteTheme, children: /* @__PURE__ */ jsx(App, {}) }) })
  );
  return { html, styles: extractStyle(cache) };
}
export {
  render
};
