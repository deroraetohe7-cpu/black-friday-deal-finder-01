// Friday Price Check: the board, its filters and its deal pages, on hash
// routes. The deals live in data.js, so the site needs no network to show
// them; each deal links out to its store. State lives in the hash, so a
// filtered view is a link you can share.
//
//   #/                       the board
//   #/deal/<id>              one deal
//   #/?q=airpods&store=Amazon&minoff=40&verdict=new-low&sort=pct
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, checkedAt } from "./data.js";
import { board, dealPage, missing } from "./views.js";

const app = document.getElementById("app");
const stats = document.getElementById("stats");

function statsLine() {
  const totalSaved = deals.reduce((s, d) => s + (d.was - d.price), 0);
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  const stores = new Set(deals.map((d) => d.store)).size;
  const medianPct =
    [...deals]
      .map((d) => Math.round((1 - d.price / d.was) * 100))
      .sort((a, b) => a - b)[Math.floor(deals.length / 2)];
  stats.innerHTML =
    `<b>${deals.length} deals</b> at ${stores} stores &middot; ` +
    `<b>${newLows} new lows</b> &middot; median discount ${medianPct}% &middot; ` +
    `total savings $${totalSaved.toLocaleString("en-US")} &middot; checked ${new Date(checkedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}`;
}

function readHash() {
  const [path, query] = location.hash.replace(/^#/, "").split("?");
  const params = new URLSearchParams(query || "");
  return {
    path,
    q: params.get("q") || "",
    category: params.get("category") || "All",
    store: params.get("store") || "All",
    minoff: params.get("minoff") || "0",
    verdict: params.get("verdict") || "all",
    sort: params.get("sort") || "pct",
  };
}

function writeHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category !== "All") params.set("category", state.category);
  if (state.store !== "All") params.set("store", state.store);
  if (state.minoff !== "0") params.set("minoff", state.minoff);
  if (state.verdict !== "all") params.set("verdict", state.verdict);
  if (state.sort !== "pct") params.set("sort", state.sort);
  const query = params.toString();
  history.replaceState(null, "", "#/" + (query ? "?" + query : ""));
}

function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  const min = Number(state.minoff);
  let shown = deals.filter((d) => {
    if (q && `${d.title} ${d.store} ${d.category}`.toLowerCase().indexOf(q) === -1) return false;
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (Math.round((1 - d.price / d.was) * 100) < min) return false;
    if (state.verdict !== "all" && d.verdict !== state.verdict) return false;
    return true;
  });
  const by = {
    pct: (a, b) => a.price / a.was - b.price / b.was,
    save: (a, b) => b.was - b.price - (a.was - a.price),
    cheap: (a, b) => a.price - b.price,
    price: (a, b) => b.price - a.price,
  };
  return [...shown].sort(by[state.sort] || by.pct);
}

function render() {
  window.__shotReady = false;
  const state = readHash();
  const match = state.path.match(/^\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Friday Price Check`;
    app.innerHTML = found ? dealPage(found) : missing();
  } else {
    document.title = "Friday Price Check — real Black Friday deals, checked today";
    app.innerHTML = board(applyFilters(state), state, deals);
    const wire = (id, key, event) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(event, () => {
        state[key] = el.value;
        writeHash(state);
        render();
      });
    };
    wire("q", "q", "input");
    wire("category", "category", "change");
    wire("store", "store", "change");
    wire("minoff", "minoff", "change");
    wire("verdict", "verdict", "change");
    wire("sort", "sort", "change");
    const q = document.getElementById("q");
    if (q) q.focus();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

statsLine();
window.addEventListener("hashchange", render);
render();
