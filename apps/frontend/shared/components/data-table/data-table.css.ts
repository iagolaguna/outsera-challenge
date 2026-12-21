import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const wrapper = style({
  width: '100%',
  overflowX: 'auto',
  transition: 'opacity 120ms ease-in',
  selectors: {
    '&[aria-busy="true"]': { opacity: 0.6 },
  },
});

export const table = style({
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: vars.fontSize.small,
});

export const headerCell = style({
  padding: `${vars.space.sm} ${vars.space.md}`,
  textAlign: 'left',
  fontWeight: 600,
  verticalAlign: 'top',
  whiteSpace: 'nowrap',
  backgroundColor: vars.color.tableHead,
  border: `1px solid ${vars.color.border}`,
});

export const cell = style({
  padding: `${vars.space.sm} ${vars.space.md}`,
  border: `1px solid ${vars.color.border}`,
  color: vars.color.textMuted,
});

export const row = style({
  selectors: {
    '&:nth-child(even)': { backgroundColor: vars.color.rowStripe },
  },
});

export const emptyCell = style([
  cell,
  {
    textAlign: 'center',
    fontStyle: 'italic',
  },
]);
