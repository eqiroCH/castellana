/**
 * Lightweight inline <head> marker: signals that `/` loaded fresh so the 3D car rolls in gently
 * alongside the hero titles (never blocks or hides the header).
 */
export const introGate = `(function(){var d=document.documentElement;try{if(location.pathname!=="/"&&location.pathname!=="/index.html")return;if(matchMedia("(prefers-reduced-motion: reduce)").matches&&!/[?&]intro=1\\b/.test(location.search))return;d.dataset.intro="ready";}catch(e){}})();`;
