/**
 * Inline <head> script, runs before first paint on every page load.
 *
 * - html[data-car="weak"]: low-end device or Save-Data → the hero keeps its still image and only loads 3D
 *   when the visitor picks a paint colour.
 * - html[data-intro="play"]: first load of «/» in this session, motion allowed, capable device → the poster
 *   is hidden and the 3D car drives in once (max. 2.5 s incl. loading, see car-scene.ts).
 * `?intro=1` forces the drive-in (QA), `?intro=0` disables it.
 */
export const INTRO_SESSION_KEY = "castellana:intro-seen";

export const introGate = `(function(){var d=document.documentElement;try{var n=navigator,c=n.connection,q=location.search;
var weak=(n.deviceMemory&&n.deviceMemory<4)||(n.hardwareConcurrency&&n.hardwareConcurrency<4)||(c&&c.saveData)||!window.WebGLRenderingContext;
if(weak)d.dataset.car="weak";
if(location.pathname!=="/"&&location.pathname!=="/index.html")return;
var hv=q.match(/[?&]hero=(a|b)\\b/);if(hv)d.dataset.hero=hv[1];
if(/[?&]intro=0\\b/.test(q))return;
var force=/[?&]intro=1\\b/.test(q);
if(!force){if(weak||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
if(sessionStorage.getItem("${"castellana:intro-seen"}"))return;sessionStorage.setItem("${"castellana:intro-seen"}","1");}
d.dataset.intro="play";}catch(e){}})();`;
