import { createGlobalTheme } from '@vanilla-extract/css';

export const vars = createGlobalTheme(':root', {
  color: {
    background: '#f4f5f7',
    surface: '#ffffff',
    sidebar: '#f8f9fa',
    header: '#343a40',
    headerText: '#ffffff',
    text: '#212529',
    textMuted: '#6c757d',
    border: '#dee2e6',
    tableHead: '#f1f3f5',
    rowStripe: '#fafbfc',
    primary: '#007bff',
    primaryHover: '#0069d9',
    primaryText: '#ffffff',
    danger: '#c0392b',
    dangerSurface: '#fdecea',
    focus: 'rgba(0, 123, 255, 0.35)',
  },
  font: {
    body: '"Open Sans", "Segoe UI", system-ui, -apple-system, Helvetica, Arial, sans-serif',
  },
  fontSize: {
    small: '0.8125rem',
    body: '0.875rem',
    subtitle: '1.125rem',
    title: '1rem',
  },
  space: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
  },
  radius: {
    sm: '3px',
    md: '4px',
  },
  shadow: {
    panel: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.08)',
  },
  size: {
    headerHeight: '48px',
    sidebarWidth: '180px',
    control: '32px',
  },
});

export const breakpoints = {
  wide: 'screen and (min-width: 1200px)',
} as const;
