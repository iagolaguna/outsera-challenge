import { styleVariants } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

const base = {
  margin: 0,
  padding: `${vars.space.sm} ${vars.space.md}`,
  borderRadius: vars.radius.sm,
  fontSize: vars.fontSize.small,
};

export const tone = styleVariants({
  info: { ...base, color: vars.color.textMuted, backgroundColor: vars.color.tableHead },
  error: { ...base, color: vars.color.danger, backgroundColor: vars.color.dangerSurface },
});
