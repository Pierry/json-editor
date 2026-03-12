import { createTheme, type Theme } from '@mui/material/styles';

export type EditorTheme = 'github' | 'darcula' | 'purple';

interface EditorColors {
  primary: string;
  secondary: string;
  text: string;
  textSecondary: string;
}

export const editorThemes: Record<EditorTheme, { label: string; colors: { light: EditorColors; dark: EditorColors } }> = {
  github: {
    label: 'GitHub',
    colors: {
      light: { primary: '#0969da', secondary: '#1a7f37', text: '#1F2328', textSecondary: '#656d76' },
      dark: { primary: '#58a6ff', secondary: '#3fb950', text: '#e6edf3', textSecondary: '#8b949e' },
    },
  },
  darcula: {
    label: 'Darcula',
    colors: {
      light: { primary: '#cf8e6d', secondary: '#6aab73', text: '#2B2B2B', textSecondary: '#787878' },
      dark: { primary: '#cf8e6d', secondary: '#6aab73', text: '#bcbec4', textSecondary: '#7a7e85' },
    },
  },
  purple: {
    label: 'Purple',
    colors: {
      light: { primary: '#7c3aed', secondary: '#a855f7', text: '#1e1b4b', textSecondary: '#6b7280' },
      dark: { primary: '#a78bfa', secondary: '#c084fc', text: '#e8e0ff', textSecondary: '#9ca3af' },
    },
  },
};

function buildTheme(mode: 'light' | 'dark', editorTheme: EditorTheme): Theme {
  const colors = editorThemes[editorTheme].colors[mode];

  return createTheme({
    palette: {
      mode,
      primary: { main: colors.primary },
      secondary: { main: colors.secondary },
      text: {
        primary: colors.text,
        secondary: colors.textSecondary,
      },
      background: {
        default: mode === 'light' ? '#F0EDE5' : '#1A1A1A',
        paper: mode === 'light' ? '#FFFFFF' : '#252525',
      },
    },
    typography: {
      fontFamily: '"Lexend", sans-serif',
    },
    shape: {
      borderRadius: 12,
    },
  });
}

export function getTheme(mode: 'light' | 'dark', editorTheme: EditorTheme): Theme {
  return buildTheme(mode, editorTheme);
}
