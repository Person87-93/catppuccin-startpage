# Startpage design direction

This document records the visual direction for the personal startpage and its companion browser tools.

## Product intent

The startpage is a personal workspace, not a SaaS landing page. It should feel dependable, calm, quick to scan, and clearly maintained by a person. Existing functionality and personal shortcuts remain important; visual polish should make them easier to use rather than turn the page into a marketing site.

## Design principles

- **Hierarchy before decoration.** Give the page one clear focal area, keep navigation predictable, and use secondary text only for context.
- **Consistent spacing.** Use a small set of repeatable gaps and padding values. Keep headings closer to the content they describe than to the previous section.
- **Readable type.** Prefer a neutral system sans-serif for interface text, comfortable sizes, restrained weights, and sentence-case labels.
- **Quiet surfaces.** Use solid or lightly tinted surfaces, thin borders, and modest shadows. Reserve blur and transparency for cases where they add real separation.
- **One accent at a time.** Keep Catppuccin as the theme foundation, but use its accent colours sparingly for focus, selected states, and meaningful status.
- **Purposeful components.** Links should behave like links, status indicators should look like status indicators, and panels should only be used where grouping is useful.
- **Responsive and accessible.** Keep keyboard focus visible, preserve text selection, maintain readable contrast, and adapt the layout instead of squeezing desktop columns onto narrow screens.
- **Personal, not corporate cosplay.** Avoid marketing hero copy, invented statistics, decorative badges, and unnecessary onboarding.

## Patterns deliberately avoided

- Full-page purple or blue gradients and glowing shadows
- Glass effects on every surface
- Identical feature-card grids used as filler
- Oversized centered headlines and decorative pill labels
- Small all-caps labels as the main hierarchy
- Excessive motion, hover movement, and animated icons
- Tiny text for information users need to read

These patterns are not inherently wrong. They become generic when used as defaults without a clear purpose.

## Applied decisions

- Remove the default animated wallpaper backgrounds from the three workspace tabs while keeping user-configurable backgrounds available.
- Use a restrained central workspace surface with a consistent border, radius, and shadow.
- Present categories in a predictable grid with compact, text-first links and consistent hit areas.
- Use decimal tab indicators and a quiet active indicator instead of decorative numeral styling.
- Restyle the digest, assignment panel, settings, music player, extension dashboard, command palette, and popup to share the same neutral surface language.
- Keep the Catppuccin palette as the theme system so the light and dark modes remain coherent.
- Default weather to Fahrenheit and remember the user's choice when switching to Celsius.

## Research notes

- The U.S. Web Design System recommends readable body text, left-aligned content, controlled line lengths, consistent spacing, and deliberate line height. Its guidance also distinguishes spacing that groups related items from spacing that separates sections.
- GOV.UK's layout guidance recommends starting with a single-column small-screen layout and constraining line lengths on wider screens.
- Apple's Human Interface Guidelines emphasize legibility, clear hierarchy, and limiting typeface variety. Its materials guidance recommends using translucent materials to distinguish functional controls rather than applying them indiscriminately to content.
- Recent commentary and audits of AI-generated interfaces point to repeated combinations of small all-caps labels, pill badges, identical card grids, gradient-heavy surfaces, and decorative glows. The important lesson is not to ban any individual style, but to make each choice serve the actual product.

## References

- [U.S. Web Design System: Typography](https://designsystem.digital.gov/typography/)
- [GOV.UK Design System: Layout](https://design-system.service.gov.uk/styles/layout/)
- [Home Office User-Centred Design Manual: Layout and typography](https://design.homeoffice.gov.uk/accessibility/page-structure/layout-typography)
- [Apple Human Interface Guidelines: Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- [Apple Human Interface Guidelines: Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- [The New Yorker: The A.I.-Design Aesthetic That's Taking Over the Internet](https://www.newyorker.com/culture/infinite-scroll/the-ai-design-aesthetic-thats-taking-over-the-internet)
- [Measured review of AI design tells across 247 websites](https://plagio.dev/blog/ai-design-tells-measured)
