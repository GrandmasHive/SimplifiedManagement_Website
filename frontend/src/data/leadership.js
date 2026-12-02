// Single source for leadership facts shown on the About page and in the
// footer. The JSON-LD in index.html repeats these facts, so keep the two in
// step: never put anything in schema that the rendered page doesn't say.
export const founder = {
  name: "Sanket Modi",
  title: "Founder and CEO",
  bio: "Sanket Modi is the founder and CEO of Simplified Management. Sanket also founded and leads B2BinDemand, a global B2B demand generation company, GTM Publications, a B2B technology media network, and Gaandiva and Grandma's Hive.",
  linkedin: "https://www.linkedin.com/in/sanket-modi-b3b9b0274/",
  // Headshot under public/images/leadership/. Leave null until a real photo
  // is supplied; the About page shows initials instead.
  photo: "/images/leadership/sanket-modi.jpg",
  companies: [
    ["B2BinDemand", "https://www.b2bindemand.com"],
    ["GTM Publications", "https://www.gtmpublications.com"],
    ["Grandma's Hive", "https://grandmashive.com"],
  ],
};

// The rest of the leadership team shown under the founder on the About page.
// Only add a person once their full name and exact title are confirmed.
// Shape: { name, title, linkedin?, photo? } with photo under /images/leadership/.
export const team = [
  { name: "Raunak Agrawal", title: "Co-founder", photo: "/images/leadership/raunak-agrawal.jpg" },
  { name: "Ajay Garg", title: "Co-founder", photo: "/images/leadership/ajay-garg.jpg" },
  { name: "Shyam Suryawanshi", title: "Lead Developer", photo: "/images/leadership/shyam-suryawanshi.jpg" },
];

export const initials = name => name.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase();
