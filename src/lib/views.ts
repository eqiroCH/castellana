/**
 * The showroom stage exists as a tall picture (phones held upright) and as a wide one (everything else, phones held
 * sideways included). The same two queries stand in globals.css as the variants `tall` and `wide`.
 */
export const TALL = "(max-width: 559px), (max-width: 767px) and (orientation: portrait)";
export const WIDE = "(min-width: 768px), (min-width: 560px) and (orientation: landscape)";

/** Rendered width of the wide picture (2:1, cover): from 1120px the stage can be as high as the window. */
export const WIDE_SIZES = "(min-width: 1120px) min(120vw, max(100vw, 200vh)), 113vw";
