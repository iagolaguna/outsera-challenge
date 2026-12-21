import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const nav = style({
  display: 'flex',
  justifyContent: 'center',
});

export const list = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space.xs,
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

export const button = style({
  minWidth: vars.size.control,
  height: vars.size.control,
  padding: `0 ${vars.space.sm}`,
  border: `1px solid transparent`,
  borderRadius: vars.radius.sm,
  backgroundColor: 'transparent',
  color: vars.color.primary,
  cursor: 'pointer',
  selectors: {
    '&:hover:not(:disabled)': { borderColor: vars.color.border },
    '&:disabled': { color: vars.color.border, cursor: 'default' },
    '&[aria-current="page"]': {
      backgroundColor: vars.color.primary,
      color: vars.color.primaryText,
    },
  },
});
