import { headers } from "next/headers";
import "./navigation-motion.css";

// Record the entry point before first paint and reuse it on Back. Do not intercept
// link navigation: browser history, modifier clicks and scroll restoration stay native.
const navigationMotion = `
(() => {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const key = "rs:motion:";
  const get = name => {
    try { return JSON.parse(sessionStorage.getItem(key + name) || "null"); }
    catch { return null; }
  };
  const put = (name, value) => {
    try { sessionStorage.setItem(key + name, JSON.stringify(value)); } catch {}
  };
  const arrival = get("link");
  const route = location.pathname + location.search;
  const fresh = arrival && arrival.route === route && Date.now() - arrival.at < 30000;
  const traversal = performance.getEntriesByType("navigation")[0]?.type === "back_forward";
  const depth = fresh ? arrival.depth : (history.state?.rsDepth ?? 0);
  const origin = fresh ? arrival.point : history.state?.rsPoint;
  history.replaceState({...history.state, rsDepth: depth, rsPoint: origin}, "");
  put("link", null);
  let cleanup;

  function direction(back) {
    const prior = get("prior");
    const activation = window.navigation?.activation;
    if (activation?.navigationType === "traverse" && activation.from && activation.from.index >= 0) {
      back = activation.from.index > activation.entry.index;
    } else if (back && prior && prior.depth !== depth) {
      back = prior.depth > depth;
    }
    const x = (back ? prior?.point : origin)?.[0] ?? 50;
    root.style.setProperty("--rs-entry", Math.max(3, Math.min(x, 97)) + "%");
    if (reduce.matches) return;
    clearTimeout(cleanup);
    root.dataset.rsRoute = back ? "back" : "forward";
    cleanup = setTimeout(() => root.removeAttribute("data-rs-route"), 620);
  }

  document.addEventListener("click", e => {
    const a = e.target.closest?.("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.altKey || e.shiftKey || e.metaKey ||
        a.hasAttribute("download") || (a.target && a.target !== "_self") ||
        a.origin !== location.origin || a.protocol !== location.protocol ||
        a.pathname + a.search === route) return;
    const rect = a.getBoundingClientRect();
    const point = [100 * (e.detail ? e.clientX : rect.left + rect.width / 2) / innerWidth,
                   100 * (e.detail ? e.clientY : rect.top + rect.height / 2) / innerHeight];
    put("link", { route: a.pathname + a.search, point, depth: depth + 1, at: Date.now() });
  });

  addEventListener("pagehide", () => {
    put("prior", { point: origin, depth });
    clearTimeout(cleanup);
    root.removeAttribute("data-rs-route");
  });
  // Cached documents do not run the bootstrap script a second time.
  addEventListener("pageshow", event => {
    if (event.persisted) direction(true);
  });
  if (fresh || traversal || location.protocol === "file:") direction(traversal);
})();
`;

export async function NavigationMotion() {
  const nonce = (await headers()).get("Content-Security-Policy")?.match(/'nonce-([^']+)'/)?.[1];
  // Browsers hide the nonce attribute from React's DOM comparison after parsing.
  return <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: navigationMotion }} />;
}
