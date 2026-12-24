/** The kinds of box a theme can round: a card, a card inside a card, a row, a control and a badge. */
export type CornerRole = 'card' | 'panel' | 'row' | 'control' | 'badge';

interface ThemeLook {
  readonly radii?: Partial<Record<CornerRole, number>>;
  readonly typography?: { readonly textFont?: string };
}

/** The theme's corner for a role as a style; null when the theme names none, so the part keeps its own corner. */
export function cornerStyle(theme: object, role: CornerRole): { borderRadius: number } | null {
  const radius = (theme as ThemeLook).radii?.[role];
  return radius === undefined ? null : { borderRadius: radius };
}

/** The font the theme sets for all text; undefined when it sets none. */
export function textFontOf(theme: object): string | undefined {
  return (theme as ThemeLook).typography?.textFont;
}
