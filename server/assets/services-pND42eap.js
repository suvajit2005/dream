import { U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { c as createLucideIcon, C as Check, B as Button, L as Link } from "./router-yDlmwWVK.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { H as House } from "./house-Dl2w8WJV.js";
import { T as TrendingUp } from "./trending-up-Bm36pz8n.js";
import { A as ArrowRight } from "./arrow-right-Civj4ve5.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$1 = [
  ["path", { d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4", key: "g0fldk" }],
  ["path", { d: "m21 2-9.6 9.6", key: "1j0ho8" }],
  ["circle", { cx: "7.5", cy: "15.5", r: "5.5", key: "yqb3hr" }]
];
const Key = createLucideIcon("key", __iconNode$1);
const __iconNode = [
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }],
  ["path", { d: "M3.103 6.034h17.794", key: "awc11p" }],
  [
    "path",
    {
      d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",
      key: "o988cm"
    }
  ]
];
const ShoppingBag = createLucideIcon("shopping-bag", __iconNode);
const SERVICES = [{
  icon: House,
  title: "Buying Assistance",
  desc: "From shortlist to closing — we negotiate, navigate paperwork, and protect your interests every step of the way.",
  points: ["Personalized property matching", "Off-market access", "Expert negotiation", "Closing & paperwork support"]
}, {
  icon: Key,
  title: "Selling Support",
  desc: "Maximize your sale price with strategic pricing, professional marketing, and a polished, multi-channel presentation.",
  points: ["Market valuation", "Pro photography & staging", "Multi-channel listing", "Buyer screening & negotiation"]
}, {
  icon: ShoppingBag,
  title: "Rental Services",
  desc: "Whether tenant or landlord — we connect the right people with the right properties under the right terms.",
  points: ["Tenant matching", "Lease drafting", "Property management", "Renewal advisory"]
}, {
  icon: TrendingUp,
  title: "Investment Consultation",
  desc: "Build long-term wealth with data-driven property strategy — from yield analysis to portfolio diversification.",
  points: ["Market & yield analysis", "Portfolio strategy", "Off-market deals", "Exit planning"]
}];
function ServicesPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-gradient-to-br from-primary to-[oklch(0.25_0.10_262)] text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-20 md:px-6 md:py-28", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-gold", children: "Our Services" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-4xl font-bold md:text-5xl lg:text-6xl", children: "Everything property, under one roof" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-2xl text-lg text-primary-foreground/85", children: "Whether you're making your first move or your fiftieth, our team has you covered." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container mx-auto px-4 py-20 md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-2", children: SERVICES.map(({
      icon: Icon,
      title,
      desc,
      points
    }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-7 w-7" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-muted-foreground", children: desc }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-5 space-y-2", children: points.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "mt-0.5 h-4 w-4 shrink-0 text-gold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p })
      ] }, p)) })
    ] }, title)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container mx-auto px-4 pb-20 md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.30_0.14_262)] p-10 text-center text-primary-foreground md:p-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold md:text-4xl", children: "Not sure where to start?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-3 max-w-xl text-primary-foreground/80", children: "Book a free consultation. We'll listen, answer questions, and recommend a path forward — no commitment." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "lg", className: "mt-7 bg-gold text-gold-foreground hover:bg-gold/90", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/contact", children: [
        "Book a Consultation ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
      ] }) })
    ] }) })
  ] });
}
export {
  ServicesPage as component
};
