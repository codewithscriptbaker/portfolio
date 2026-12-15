export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

/**
 * Add real client/colleague quotes here when available.
 * Leave empty to hide the section automatically.
 */
export const TESTIMONIALS: Testimonial[] = [
  // Example:
  // {
  //   quote: "CleanCraft delivered a reliable offline AI pipeline under tight constraints.",
  //   name: "Client Name",
  //   role: "Product Lead, Company",
  // },
];
