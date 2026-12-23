import { WIDE } from "@/lib/views";

/**
 * Inline <head> script, runs before first paint on every page load. Sets attributes on <html>:
 *
 * - data-js            scripts run (placeholders that need one may show).
 * - data-intro="play"  first load of «/» in this session, motion allowed, no Save-Data or 2G/3G: the car drives in once.
 *                      `?intro=1` forces it (QA), `?intro=0` skips it.
 * - data-hero="a|b"    hero variant from ?hero=a (day) or ?hero=b (night, default).
 * - data-day           the wall is light right now, so text on it is dark. The film always plays at night: with ?hero=a
 *                      this waits until the car has stopped and daylight comes up.
 * - data-review        ?pruefen=1 makes the [PRÜFEN] / [BILD FEHLT] markers visible.
 * - data-live          script runs and motion is welcome: the import scene may pin and light up step by step.
 */
export const headGate = `(function(){var d=document.documentElement;d.dataset.js="1";try{
var n=navigator,c=n.connection||{},q=location.search;
if(/[?&]pruefen=1\\b/.test(q))d.dataset.review="1";
var still=matchMedia("(prefers-reduced-motion: reduce)").matches;if(!still)d.dataset.live="1";
if(location.pathname!=="/"&&location.pathname!=="/index.html")return;
var h=q.match(/[?&]hero=(a|b)\\b/);if(h)d.dataset.hero=h[1];var day=h&&h[1]==="a";if(day)d.dataset.day="1";
if(/[?&]intro=0\\b/.test(q))return;
if(!/[?&]intro=1\\b/.test(q)){
if((n.deviceMemory&&n.deviceMemory<2)||c.saveData||/2g|3g/.test(c.effectiveType||"")||still)return;
if(sessionStorage.getItem("castellana:intro-seen"))return;sessionStorage.setItem("castellana:intro-seen","1");}
d.dataset.intro="play";if(day)delete d.dataset.day;}catch(e){}})();`;

/**
 * Inline script right behind the <video> in the hero, so the film starts loading while the page is still being
 * parsed and does not wait for hydration. If it cannot start within 1.6 s the still simply appears.
 */
export const filmScript = `(function(){var d=document.documentElement,v=document.getElementById("hero-film");
if(!v||d.dataset.intro!=="play")return;var over=false,t;
function done(){if(over)return;over=true;clearTimeout(t);d.dataset.intro="done";
if(d.dataset.hero==="a")setTimeout(function(){d.dataset.day="1"},260);
setTimeout(function(){v.removeAttribute("src");v.load()},1000)}
t=setTimeout(done,1600);
v.addEventListener("playing",function(){if(over)return;clearTimeout(t);d.dataset.intro="running";t=setTimeout(done,3000)},{once:true});
v.addEventListener("ended",done);v.addEventListener("error",done);
v.muted=true;v.src="/media/drive-in-"+(matchMedia("${WIDE}").matches?"desk":"mob")+".mp4";
var p=v.play();if(p&&p.catch)p.catch(done);})();`;
