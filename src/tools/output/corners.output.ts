import type { IUtility } from '@interfaces/preset.interface';

/** How the rounded corners of the project are drawn: quarter circles, or continuous corners (Apple's squircle) */
export type Corners = 'round' | 'squircle';

/** A continuous corner looks tighter than a quarter circle of the same radius: a third more keeps the same softness */
export const SQUIRCLE_RADIUS_FACTOR = 4 / 3;
/** From this radius on, a value means "a pill" (9999px): the shape stays round */
const PILL_FROM_PX = 999;

export const readCorners = (value: unknown): Corners => (value === 'squircle' ? 'squircle' : 'round');

const isRadiusUtility = (utility: IUtility) => /(^|[;\s])border-radius\s*:/.test(utility?.declaration ?? '');
const pxOf = (value: string): number | null => {
    const match = /^\s*([0-9]*\.?[0-9]+)px\s*$/.exec(value ?? '');
    return match ? Number(match[1]) : null;
};
/** A radius that draws a circle or a pill: a percentage, or a huge length */
const isRound = (value: string) => /%\s*$/.test(value ?? '') || (pxOf(value) ?? 0) >= PILL_FROM_PX;
const grown = (px: number) => `${Math.round(px * SQUIRCLE_RADIUS_FACTOR * 100) / 100}px`;

/**
 * The rules of continuous corners, for `global.corners: "squircle"` ('' otherwise, so nothing changes by default).
 * Only where the browser can draw them (`corner-shape`): elsewhere corners stay round, with the configured radius.
 * - every element takes `corner-shape: squircle` (it only shows where there is a border-radius)
 * - the radius classes that draw a circle or a pill (50%, 9999px) keep `corner-shape: round`
 * - the other radius variations grow by a third: their classes, and their css variables when the utility exports them
 */
export const cornersCss = (corners: unknown, utilities: IUtility[]): string => {
    if (readCorners(corners) !== 'squircle') { return ''; }

    const roundSelectors: string[] = [];
    const variables: string[] = [];
    const classes: string[] = [];

    for (const utility of (utilities ?? []).filter(isRadiusUtility)) {
        const variations = Array.isArray(utility.variations) ? {} : (utility.variations ?? {});

        for (const [name, value] of Object.entries(variations)) {
            const selector = name === 'default' ? `.${utility.prefix}` : `.${utility.prefix}-${name}`;
            if (isRound(value)) {
                roundSelectors.push(selector);
                continue;
            }

            const px = pxOf(value);
            if (!px) { continue; }

            // Exported variations are css variables, which custom css reads too
            if (utility.export === 'variations') {
                variables.push(`    --${utility.prefix}-${name}: ${grown(px)};`);
            }
            // The classes are written with their value unless exported: both cases are covered by the rule itself
            classes.push(`  ${selector} { border-radius: ${grown(px)} !important; }`);
        }
    }

    const blocks = [
        `  *,\n  *::before,\n  *::after {\n    corner-shape: squircle;\n  }`,
        roundSelectors.length ? `  ${roundSelectors.join(',\n  ')} {\n    corner-shape: round;\n  }` : '',
        variables.length ? `  :root {\n${variables.join('\n')}\n  }` : '',
        classes.join('\n'),
    ].filter(Boolean);

    return `${cornersComment}\n@supports (corner-shape: squircle) {\n${blocks.join('\n\n')}\n}`;
};

const cornersComment = `/**
   * Continuous corners (global.corners: "squircle"): a rounded corner is drawn as a
   * smooth curve instead of a quarter circle, where the browser knows corner-shape.
   * Radii grow by a third there, and what is round stays round.
   *
   * In your own css, follow a round shape (border-radius: 50%, 9999px) with
   * corner-shape: round;
   */`;
