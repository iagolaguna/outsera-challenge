import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const filterControl = style({
  width: '100%',
  minWidth: '110px',
  height: '28px',
  padding: `0 ${vars.space.sm}`,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.surface,
  fontWeight: 400,
});
