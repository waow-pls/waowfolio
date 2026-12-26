/**
 * 88x31 button grids. Each slot needs an image, a link, and alt text.
 * Swap the placeholder SVG and href when real buttons are ready.
 */
export type ButtonSlot = {
  image: string;
  href: string;
  alt: string;
};

const placeholderButton = (label: string): ButtonSlot => ({
  image: "/placeholders/button-88x31.svg",
  href: "#button-placeholder",
  alt: `${label} — placeholder 88x31 button`,
});

export const personalityButtons: ButtonSlot[] = [
  placeholderButton("personality button 01"),
  placeholderButton("personality button 02"),
  placeholderButton("personality button 03"),
  placeholderButton("personality button 04"),
  placeholderButton("personality button 05"),
  placeholderButton("personality button 06"),
];

export const affiliateButtons: ButtonSlot[] = [
  placeholderButton("affiliate button 01"),
  placeholderButton("affiliate button 02"),
  placeholderButton("affiliate button 03"),
  placeholderButton("affiliate button 04"),
  placeholderButton("affiliate button 05"),
  placeholderButton("affiliate button 06"),
  placeholderButton("affiliate button 07"),
  placeholderButton("affiliate button 08"),
];
