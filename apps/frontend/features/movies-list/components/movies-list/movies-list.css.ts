import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const headerStack = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: vars.space.xs,
  textAlign: 'center',
});
