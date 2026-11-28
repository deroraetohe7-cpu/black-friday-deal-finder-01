// HTML for the board and the deal pages. Every value from the data is
// escaped before it goes into the page, so a store name or a note can never
// break the markup.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
const pctOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const when = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

export const verdictLabel = {
  "new-low": "NEW LOW",
  strong: "STRONG DEAL",
  routine: "ROUTINE SALE",
};

export function card(d) {
  return `<li class="card">
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="price-row"><span class="price">${usd(d.price)}</span>
    <span class="was">${usd(d.was)}</span>
    <span class="off">${pctOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p><span class="chip chip-${escape(d.verdict)}">${verdictLabel[d.verdict]}</span></p>
  <p class="note">${escape(d.note)}</p>
  <p class="checked">Checked ${when(d.checked)} &middot; read in ${escape(d.source)}</p>
  <a class="store-link" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} &rarr;</a>
</li>`;
}

export function board(deals, state, total) {
  const rows = deals.map(card).join("\n");
  return `<section class="controls" aria-label="Find a deal">
  <label>Search <input type="search" id="q" value="${escape(state.q)}" placeholder="Product, store or category"></label>
  <label>Category <select id="category">
    ${["All", ...new Set(total.map((d) => d.category))].map((c) => `<option value="${escape(c)}"${state.category === c ? " selected" : ""}>${escape(c)}</option>`).join("")}
  </select></label>
  <label>Store <select id="store">
    ${["All", ...new Set(total.map((d) => d.store))].map((s) => `<option value="${escape(s)}"${state.store === s ? " selected" : ""}>${escape(s)}</option>`).join("")}
  </select></label>
  <label>Discount <select id="minoff">
    ${[["0", "Any discount"], ["25", "25% off or more"], ["40", "40% off or more"], ["50", "50% off or more"]].map(([v, l]) => `<option value="${v}"${state.minoff === v ? " selected" : ""}>${l}</option>`).join("")}
  </select></label>
  <label>Verdict <select id="verdict">
    ${[["all", "Any verdict"], ["new-low", "New lows only"], ["strong", "Strong deals only"], ["routine", "Routine sales only"]].map(([v, l]) => `<option value="${v}"${state.verdict === v ? " selected" : ""}>${l}</option>`).join("")}
  </select></label>
  <label>Sort <select id="sort">
    ${[["pct", "Biggest % off"], ["save", "Biggest $ saved"], ["cheap", "Lowest price"], ["price", "Highest price"]].map(([v, l]) => `<option value="${v}"${state.sort === v ? " selected" : ""}>${l}</option>`).join("")}
  </select></label>
</section>
<p class="count"><b>${deals.length}</b> of ${total.length} deals shown &middot; total savings on this board ${usd(total.reduce((s, d) => s + saved(d), 0))}</p>
${deals.length === 0 ? '<p class="empty">No deal matches those filters. Clear the search or lower the discount.</p>' : `<ul class="grid">${rows}</ul>`}`;
}

export function dealPage(d) {
  return `<section class="detail">
  <p class="back"><a href="#/">&larr; All deals</a></p>
  <h2>${escape(d.title)}</h2>
  <p><span class="chip chip-${escape(d.verdict)}">${verdictLabel[d.verdict]}</span></p>
  <p class="price-row"><span class="price">${usd(d.price)}</span>
    <span class="was">${usd(d.was)}</span>
    <span class="off">${pctOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${pctOff(d)}% off, ${usd(saved(d))} saved</dd>
    <dt>Verdict</dt><dd><strong>${verdictLabel[d.verdict]}</strong> &mdash; ${escape(d.note)}</dd>
    <dt>Checked</dt><dd>${when(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="store-link" href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)} &rarr;</a></p>
  <p class="note">Prices change fast over Black Friday weekend. This price was read at the
  time above; check it at the store before you pay.</p>
</section>`;
}

export function missing() {
  return `<p class="empty"><a href="#/">&larr; All deals</a></p><h2>Not found</h2>
<p>There is no deal at this address.</p>`;
}
