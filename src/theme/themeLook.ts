import type { TextStyle } from 'react-native';

/** The kinds of box a theme can round: a card, a card inside a card, a row, a control and a badge. */
export type CornerRole = 'card' | 'panel' | 'row' | 'control' | 'badge';

/** Corners by role in px; an app theme may also carry a scale of its own, which the parts ignore. */
export type ThemeCorners = Partial<Record<CornerRole, number>> & Partial<Record<'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'pill', number | string>>;

/** The type settings of an app theme; the parts read only `textFont`. */
export interface ThemeTypography {
  textFont?: string;
  fontFamily?: string;
  headingScale?: number;
}

interface ThemeLook {
  readonly radii?: ThemeCorners;
  readonly typography?: ThemeTypography;
}

/** The theme's corner for a role as a style; null when the theme names none, so the part keeps its own corner. */
export function cornerStyle(theme: ThemeLook, role: CornerRole): { borderRadius: number } | null {
  const radius = theme.radii?.[role];
  return radius === undefined ? null : { borderRadius: radius };
}

/** The theme's text font as a style; null when the theme sets none, so the text keeps the system font. */
export function textFontStyle(theme: ThemeLook): Pick<TextStyle, 'fontFamily'> | null {
  const fontFamily = theme.typography?.textFont;
  return fontFamily === undefined ? null : { fontFamily };
}
