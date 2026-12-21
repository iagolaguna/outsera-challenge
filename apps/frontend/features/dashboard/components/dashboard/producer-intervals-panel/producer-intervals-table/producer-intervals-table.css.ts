import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const group = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
});

export const subtitle = style({
  fontSize: vars.fontSize.subtitle,
  fontWeight: 400,
});
