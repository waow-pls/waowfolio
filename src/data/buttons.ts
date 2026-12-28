/**
 * 88x31 button grids. Each slot needs an image and alt text.
 * Leave href unset while the slot is a labeled placeholder.
 * Swap the placeholder SVG and add href when real buttons are ready.
 */
export type ButtonSlot = {
	image: string;
	href?: string;
	alt: string;
};

const placeholderButton = (label: string): ButtonSlot => ({
	image: '/placeholders/button-88x31.svg',
	alt: `${label} — placeholder 88x31 button, link not added yet`,
});

export const miscButtons: ButtonSlot[] = [
	placeholderButton('button 01'),
	placeholderButton('button 02'),
	placeholderButton('button 03'),
	placeholderButton('button 04'),
	placeholderButton('button 05'),
	placeholderButton('button 06'),
];

export const affiliateButtons: ButtonSlot[] = [
	placeholderButton('affiliate button 01'),
	placeholderButton('affiliate button 02'),
	placeholderButton('affiliate button 03'),
	placeholderButton('affiliate button 04'),
	placeholderButton('affiliate button 05'),
	placeholderButton('affiliate button 06'),
];

/** Homepage PERSONALITY window still imports this name. */
export const personalityButtons = miscButtons;
