import { U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { c as createLucideIcon, n as BUSINESS, H as Heart, b as Building2, B as Button, L as Link } from "./router-yDlmwWVK.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { S as ShieldCheck } from "./shield-check-CTrAbTNj.js";
import { T as TrendingUp } from "./trending-up-Bm36pz8n.js";
import { U as Users } from "./users-mCGW9k8z.js";
import { A as ArrowRight } from "./arrow-right-Civj4ve5.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode);
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-gradient-to-br from-primary to-[oklch(0.25_0.10_262)] text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-20 md:px-6 md:py-28", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-gold", children: "About Us" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-4xl font-bold md:text-5xl lg:text-6xl", children: "Real estate, done with care" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-2xl text-lg text-primary-foreground/85", children: "We are a boutique brokerage built on local expertise, transparent advice, and an unwavering commitment to our clients' goals." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto px-4 py-20 md:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-12 lg:grid-cols-2 lg:items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative aspect-[4/3] overflow-hidden rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80", alt: "Our team", className: "h-full w-full object-cover" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-gold", children: "Our Story" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-1 font-display text-3xl font-bold md:text-4xl", children: "Built on relationships, powered by results" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-muted-foreground", children: [
            "Founded in ",
            BUSINESS.location,
            ", ",
            BUSINESS.name,
            " began with a simple belief: that buying or selling a property should feel personal, transparent, and stress-free. Today, we serve a community of families, professionals, and investors across ",
            BUSINESS.stats.citiesServed,
            " cities."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground", children: "Every listing, every showing, every negotiation — we treat it as if it were our own home or investment. That's why our clients come back, and why they refer us to the people they care about most." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-20 grid grid-cols-2 gap-6 md:grid-cols-4", children: [{
        value: BUSINESS.stats.yearsExperience,
        label: "Years of experience"
      }, {
        value: BUSINESS.stats.propertiesSold,
        label: "Properties closed"
      }, {
        value: BUSINESS.stats.happyClients,
        label: "Happy clients"
      }, {
        value: BUSINESS.stats.citiesServed,
        label: "Cities served"
      }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl font-bold text-primary", children: s.value }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-xs uppercase tracking-wider text-muted-foreground", children: s.label })
      ] }, s.label)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary/40 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto mb-12 max-w-2xl text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-gold", children: "Why choose us" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-1 font-display text-3xl font-bold md:text-4xl", children: "A different kind of brokerage" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-3", children: [{
        icon: ShieldCheck,
        title: "Transparent",
        desc: "No hidden fees, no surprises. Every step is explained."
      }, {
        icon: Heart,
        title: "People-first",
        desc: "We take the time to understand what truly matters to you."
      }, {
        icon: Award,
        title: "Award-winning",
        desc: "Recognized for service excellence, year after year."
      }, {
        icon: TrendingUp,
        title: "Data-driven",
        desc: "Decisions backed by hard market data, not hunches."
      }, {
        icon: Building2,
        title: "Wide network",
        desc: "Off-market access through our trusted relationships."
      }, {
        icon: Users,
        title: "Always available",
        desc: "Direct access to your agent — never an answering service."
      }].map(({
        icon: Icon,
        title,
        desc
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-sm text-muted-foreground", children: desc })
      ] }, title)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container mx-auto px-4 py-20 md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.30_0.14_262)] p-10 text-center text-primary-foreground md:p-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold md:text-4xl", children: "Let's start a conversation" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-3 max-w-xl text-primary-foreground/80", children: "Whether you're buying, selling, or just exploring — we'd love to help." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "lg", className: "mt-7 bg-gold text-gold-foreground hover:bg-gold/90", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/contact", children: [
        "Contact Us ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
      ] }) })
    ] }) })
  ] });
}
export {
  AboutPage as component
};
