import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const body = style({
  display: 'flex',
  minHeight: `calc(100vh - ${vars.size.headerHeight})`,
});

export const sidebar = style({
  flex: `0 0 ${vars.size.sidebarWidth}`,
  padding: `${vars.space.lg} ${vars.space.md}`,
  backgroundColor: vars.color.sidebar,
  borderRight: `1px solid ${vars.color.border}`,
});

export const content = style({
  flex: 1,
  minWidth: 0,
  padding: vars.space.xl,
});
