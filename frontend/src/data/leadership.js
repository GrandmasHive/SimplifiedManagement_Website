// Single source for leadership facts shown on the About page and in the
// footer. The JSON-LD in index.html repeats these facts, so keep the two in
// step: never put anything in schema that the rendered page doesn't say.
export const founder = {
  name: "Sanket Modi",
  title: "Founder and CEO",
  bio: "Sanket Modi is the founder and CEO of Simplified Management. Sanket also founded and leads B2BinDemand, a global B2B demand generation company, GTM Publications, a B2B technology media network, and Gaandiva and Grandma's Hive.",
  linkedin: "https://www.linkedin.com/in/sanket-modi-b3b9b0274/",
  companies: [
    ["B2BinDemand", "https://www.b2bindemand.com"],
    ["GTM Publications", "https://www.gtmpublications.com"],
    ["Grandma's Hive", "https://grandmashive.com"],
  ],
};
