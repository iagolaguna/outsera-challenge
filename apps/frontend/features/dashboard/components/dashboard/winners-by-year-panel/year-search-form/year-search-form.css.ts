import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const form = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
});

export const controls = style({
  display: 'flex',
  gap: vars.space.sm,
});

export const input = style({
  flex: 1,
  minWidth: 0,
  height: vars.size.control,
  padding: `0 ${vars.space.md}`,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.surface,
  selectors: {
    '&[aria-invalid="true"]': { borderColor: vars.color.danger },
  },
});

export const button = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: vars.size.control,
  height: vars.size.control,
  padding: 0,
  border: 'none',
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.primary,
  color: vars.color.primaryText,
  cursor: 'pointer',
  selectors: {
    '&:hover': { backgroundColor: vars.color.primaryHover },
  },
});

export const error = style({
  margin: 0,
  color: vars.color.danger,
  fontSize: vars.fontSize.small,
});
