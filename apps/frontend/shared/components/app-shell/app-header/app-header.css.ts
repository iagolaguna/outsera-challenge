import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const header = style({
  position: 'sticky',
  top: 0,
  zIndex: 10,
  display: 'flex',
  alignItems: 'center',
  height: vars.size.headerHeight,
  padding: `0 ${vars.space.lg}`,
  backgroundColor: vars.color.header,
  color: vars.color.headerText,
});

export const brand = style({
  fontSize: vars.fontSize.title,
  fontWeight: 600,
});
