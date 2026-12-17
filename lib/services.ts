/** Everything KandyCoder builds, as order lines on the homepage sheet. */
export const SERVICES = [
  { id: "pos", line: "POS & billing", note: "Shops, cafes, restaurants" },
  { id: "erp", line: "ERP & stock", note: "Branches, staff, accounts" },
  { id: "web", line: "Websites & online shops", note: "Orders sync with stock" },
  { id: "lms", line: "LMS / online classes", note: "Schools, tutors, institutes" },
  { id: "cms", line: "CMS & admin panels", note: "Edit your site yourself" },
  { id: "ai", line: "WhatsApp AI agents", note: "Replies and bookings 24/7" },
  { id: "custom", line: "Anything else you need", note: "Custom built for you" },
] as const

export type ServiceId = (typeof SERVICES)[number]["id"]
