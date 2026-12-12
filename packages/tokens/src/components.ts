// Props shared by @pass/ds-web and @pass/ds-native. Both packages render these
// variants with their own styling system, so only names and sizes live here.

// buy/sell carry the up/down colors; primary is the one main action of a screen.
export const buttonVariants = ['primary', 'secondary', 'subtle', 'buy', 'sell'] as const;
export type ButtonVariant = (typeof buttonVariants)[number];

// Heights. `small` still gives a finger 44px (touch target).
export const buttonSizes = ['large', 'medium', 'small'] as const;
export type ButtonSize = (typeof buttonSizes)[number];
export const buttonHeight: Record<ButtonSize, number> = { large: 56, medium: 48, small: 44 };
export const buttonRadius: Record<ButtonSize, number> = { large: 16, medium: 14, small: 12 };
export const buttonFontSize: Record<ButtonSize, number> = { large: 17, medium: 16, small: 15 };

export const badgeVariants = ['neutral', 'primary', 'warning', 'buy', 'sell'] as const;
export type BadgeVariant = (typeof badgeVariants)[number];

// Segmented control (국내/미국, 지정가/시장가, 기간). One track, the chosen segment raised.
export const segmentedHeight = 44;

// List rows: one height for every row with a face tile, so lists line up.
export const listRowHeight = 72;
export const markSizes = { small: 32, medium: 40, large: 48 } as const;
export type MarkSize = keyof typeof markSizes;

// Inputs (가격·수량·검색): one height and the control radius.
export const controlHeight = 52;
