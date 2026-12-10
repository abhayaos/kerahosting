/**
 * Kera Hosting — central site content.
 * Edit prices, contact details, and FAQs here; every page reads from this file.
 */

export const site = {
  name: "Kera Hosting",
  email: "support@kerahosting.com",
  salesEmail: "hello@kerahosting.com",
  location: "Kathmandu, Nepal",
  hours: "Sunday – Friday, 10:00 – 18:00 NPT",
  responseTime: "We usually reply within one business day.",
};

/** Prices in NPR. `yearlyMonthly` = per-month price when billed yearly. */
export const plans = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For a personal site or first project.",
    monthly: 149,
    yearlyMonthly: 99,
    featured: false,
    cta: "Start with Starter",
    features: [
      "1 website",
      "10 GB NVMe storage",
      "Free SSL certificate",
      "5 email accounts",
      "Weekly backups",
      "1-click WordPress install",
      "Community support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For businesses that are growing online.",
    monthly: 349,
    yearlyMonthly: 279,
    featured: true,
    badge: "Most popular",
    cta: "Start with Growth",
    features: [
      "10 websites",
      "50 GB NVMe storage",
      "Free .com.np domain (1st year)",
      "Unlimited email accounts",
      "Daily backups",
      "Free CDN included",
      "Staging site",
      "Priority support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For stores, apps, and high-traffic sites.",
    monthly: 649,
    yearlyMonthly: 519,
    featured: false,
    cta: "Start with Pro",
    features: [
      "Unlimited websites",
      "200 GB NVMe storage",
      "Free domain (1st year)",
      "Unlimited email accounts",
      "Daily + off-site backups",
      "Free CDN + DDoS protection",
      "Staging + Git deploys",
      "Priority support",
    ],
  },
];

export const stats = [
  { value: "99.9%", label: "Uptime SLA" },
  { value: "Rs. 99", label: "Plans from /month" },
  { value: "24/7", label: "Monitoring & security" },
  { value: "30-day", label: "Money-back guarantee" },
];

export const tlds = [
  { ext: ".com", price: 1499, note: "The classic, worldwide" },
  { ext: ".com.np", price: 1000, note: "Nepal businesses" },
  { ext: ".np", price: 750, note: "Short and local" },
  { ext: ".org", price: 1299, note: "Communities & NGOs" },
  { ext: ".net", price: 1399, note: "Tech & networks" },
  { ext: ".io", price: 3999, note: "Developer favourites" },
  { ext: ".me", price: 1899, note: "Personal brands" },
  { ext: ".shop", price: 499, note: "Stores — promo price" },
];

export const compareRows = [
  { label: "Websites", values: ["1", "10", "Unlimited"] },
  { label: "NVMe storage", values: ["10 GB", "50 GB", "200 GB"] },
  { label: "Free SSL certificate", values: [true, true, true] },
  { label: "Email accounts", values: ["5", "Unlimited", "Unlimited"] },
  { label: "Free domain (1st year)", values: [false, ".com.np", "Any single domain"] },
  { label: "Backups", values: ["Weekly", "Daily", "Daily + off-site"] },
  { label: "CDN", values: [false, true, true] },
  { label: "Staging site", values: [false, true, true] },
  { label: "Git deploys", values: [false, false, true] },
  { label: "DDoS protection", values: ["Basic", "Standard", "Advanced"] },
  { label: "Support", values: ["Community", "Priority", "Priority"] },
];

export const faqs = [
  {
    q: "How do I pay? Do you accept eSewa / Khalti?",
    a: "Yes — plans are priced in NPR and we accept eSewa, Khalti, FonePay, and bank transfer alongside cards. Paid annually, every plan gets the lower yearly rate automatically.",
  },
  {
    q: "Can I register a .np or .com.np domain with Kera?",
    a: "Yes. .np and .com.np domains are available on every plan, and the Growth and Pro plans include a free domain for the first year. Domain prices are listed on our Domains page.",
  },
  {
    q: "Will you migrate my existing site for me?",
    a: "Yes, free. Tell us where your site lives today (cPanel, another host, or a blank server) and our team will move your files, database, and email — most migrations finish within a day.",
  },
  {
    q: "What is the 30-day money-back guarantee?",
    a: "If Kera isn't right for you in the first 30 days, email support and we'll refund your hosting payment in full — no questions, no forms. Domain registrations are refunded only before activation, per registry rules.",
  },
  {
    q: "Is SSL really free?",
    a: "Yes. Every plan includes a free Let's Encrypt SSL certificate, installed automatically and renewed for you. Your site serves over HTTPS from day one, at no extra cost.",
  },
  {
    q: "What kind of support do you offer?",
    a: "Real humans, in English and Nepali, based in Kathmandu. Starter includes community support, Growth and Pro get priority support — and we'll help with migration, DNS, and email setup, not just billing questions.",
  },
];

export const testimonials = [
  {
    quote:
      "Moved my shop's site to Kera in an afternoon. They handled the migration, SSL, and email — I just kept taking orders. Page loads feel instant now.",
    name: "Anisha Shrestha",
    role: "Owner, boutique store — Kathmandu",
  },
  {
    quote:
      "Honest NPR pricing, no renewal surprises, and support that actually answers. That keeps me deploying at 11pm without worry.",
    name: "Bibek Rana",
    role: "Web developer — Pokhara",
  },
  {
    quote:
      "We run our NGO's site and donation pages on Kera. Uptime has been perfect, backups save us constantly, and the team explains things in plain Nepali when needed.",
    name: "Sarita Tamang",
    role: "Program lead, local NGO — Lalitpur",
  },
];

export const formatNPR = (n) => `Rs. ${n.toLocaleString("en-IN")}`;
