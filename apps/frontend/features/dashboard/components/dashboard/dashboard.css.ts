import { style } from '@vanilla-extract/css';
import { breakpoints, vars } from '@/styles/theme.css';

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: vars.space.xl,
  alignItems: 'start',
  '@media': {
    [breakpoints.wide]: { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
  },
});
