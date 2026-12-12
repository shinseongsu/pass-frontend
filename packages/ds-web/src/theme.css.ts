import { createGlobalTheme } from '@vanilla-extract/css';
import { color, radius, space, typography } from '@pass/tokens';

type Pixels<T> = { [K in keyof T]: string };
const px = <T extends Record<string, number>>(values: T) =>
  Object.fromEntries(Object.entries(values).map(([key, value]) => [key, `${value}px`])) as Pixels<T>;

// Project-owned semantic tokens from @pass/tokens, exposed as CSS variables on :root.
export const theme = createGlobalTheme(':root', {
  color: { ...color },
  radius: px(radius),
  space: px(space),
  font: px(typography.size),
  weight: { ...typography.weight },
});
