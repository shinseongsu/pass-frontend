import { style, styleVariants } from '@vanilla-extract/css';
import { markSizes } from '@pass/tokens';

export const mark = style({
  display: 'inline-grid',
  placeItems: 'center',
  flexShrink: 0,
  borderRadius: '50%',
  color: '#ffffff',
  fontWeight: 700,
  lineHeight: 1,
  userSelect: 'none',
});
export const sizes = styleVariants({
  small: { width: markSizes.small, height: markSizes.small, fontSize: 14 },
  medium: { width: markSizes.medium, height: markSizes.medium, fontSize: 17 },
  large: { width: markSizes.large, height: markSizes.large, fontSize: 20 },
});
