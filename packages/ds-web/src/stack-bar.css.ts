import { style } from '@vanilla-extract/css';

export const bar = style({
  display: 'flex',
  gap: 2,
  height: 12,
  borderRadius: 6,
  overflow: 'hidden',
});
export const part = style({ height: '100%', minWidth: 3 });
