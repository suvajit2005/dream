import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { c as createLucideIcon, u as useNavigate, s as supabase, n as BUSINESS, S as Search, B as Button, L as Link, M as MapPin, P as Plus } from "./router-yDlmwWVK.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { I as Input } from "./input-CxeWrBUX.js";
import { T as Tabs, a as TabsList, b as TabsTrigger } from "./tabs-B-HBi8lv.js";
import { a as PropertyCard } from "./PropertyCard-B1VEIoRY.js";
import { H as House } from "./house-Dl2w8WJV.js";
import { A as ArrowRight } from "./arrow-right-Civj4ve5.js";
import { S as ShieldCheck } from "./shield-check-CTrAbTNj.js";
import { T as TrendingUp } from "./trending-up-Bm36pz8n.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./chevron-left-f62f2U9F.js";
import "./loader-circle-CjxBbDNg.js";
const __iconNode$3 = [
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M12 6h.01", key: "1vi96p" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M16 6h.01", key: "1x0f13" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M8 6h.01", key: "1dz90k" }],
  ["path", { d: "M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3", key: "cabbwy" }],
  ["rect", { x: "4", y: "2", width: "16", height: "20", rx: "2", key: "1uxh74" }]
];
const Building = createLucideIcon("building", __iconNode$3);
const __iconNode$2 = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5", key: "slp6dd" }],
  [
    "path",
    {
      d: "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",
      key: "o0xfot"
    }
  ],
  ["path", { d: "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05", key: "wn3emo" }]
];
const Store = createLucideIcon("store", __iconNode$1);
const __iconNode = [
  ["path", { d: "M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11", key: "pb2vm6" }],
  [
    "path",
    {
      d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z",
      key: "doq5xv"
    }
  ],
  ["path", { d: "M6 13h12", key: "yf64js" }],
  ["path", { d: "M6 17h12", key: "1jwigz" }]
];
const Warehouse = createLucideIcon("warehouse", __iconNode);
const CATEGORIES = [{
  icon: House,
  label: "Apartments",
  filter: {
    category: "apartment",
    type: "residential"
  }
}, {
  icon: Building,
  label: "Houses & Villas",
  filter: {
    category: "house",
    type: "residential"
  }
}, {
  icon: MapPin,
  label: "Plots",
  filter: {
    category: "plot",
    type: "residential"
  }
}, {
  icon: Store,
  label: "Shops",
  filter: {
    category: "shop",
    type: "commercial"
  }
}, {
  icon: Warehouse,
  label: "Warehouses",
  filter: {
    category: "warehouse",
    type: "commercial"
  }
}, {
  icon: Building,
  label: "Offices",
  filter: {
    category: "office",
    type: "commercial"
  }
}];
const TESTIMONIALS = [{
  name: "Subrata D.",
  role: "Buyer in Purulia",
  text: "Found a 3BHK in Bhatbandh within two weeks. The verified listings made all the difference."
}, {
  name: "Ananya G.",
  role: "Landlord",
  text: "Listed my shop on Saheed Khudiram Road and got three serious enquiries the first day."
}, {
  name: "Rahul P.",
  role: "Investor",
  text: "Honest pricing, real photos, and genuine sellers. Exactly what Purulia needed."
}];
function HomePage() {
  const navigate = useNavigate();
  const [tab, setTab] = reactExports.useState("sale");
  const [q, setQ] = reactExports.useState("");
  const [featured, setFeatured] = reactExports.useState([]);
  const [recent, setRecent] = reactExports.useState([]);
  reactExports.useEffect(() => {
    supabase.from("properties").select("id,title,description,property_type,listing_type,category,price,city,locality,address,pincode,latitude,longitude,bedrooms,bathrooms,area_sqft,furnishing,floor_number,total_floors,amenities,images,is_verified,is_featured,contact_phone,contact_whatsapp,owner_id,views,created_at").eq("status", "active").eq("is_verified", true).eq("is_featured", true).limit(6).then(({
      data
    }) => setFeatured(data ?? [])).catch((err) => {
      console.error("Failed to fetch featured properties:", err);
      setFeatured([]);
    });
    supabase.from("properties").select("id,title,description,property_type,listing_type,category,price,city,locality,address,pincode,latitude,longitude,bedrooms,bathrooms,area_sqft,furnishing,floor_number,total_floors,amenities,images,is_verified,is_featured,contact_phone,contact_whatsapp,owner_id,views,created_at").eq("status", "active").eq("is_verified", true).order("created_at", {
      ascending: false
    }).limit(6).then(({
      data
    }) => setRecent(data ?? [])).catch((err) => {
      console.error("Failed to fetch recent properties:", err);
      setRecent([]);
    });
  }, []);
  const handleSearch = (e) => {
    e.preventDefault();
    navigate({
      to: "/properties",
      search: {
        q: q || void 0,
        listing: tab
      }
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-cover bg-center", style: {
        backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80')"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-[hsl(215_70%_18%/0.85)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative container mx-auto px-4 pt-16 pb-32 md:px-6 md:pt-24 md:pb-44", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl text-primary-foreground animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block rounded-full bg-orange/20 border border-orange/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange", children: BUSINESS.tagline }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-5 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl", children: [
          "Find Your ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-orange", children: "Perfect Home" }),
          " in Purulia"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-xl text-base text-primary-foreground/90 md:text-lg", children: "Verified listings, real photos, and honest prices. Buy, rent, or post your property in just a few clicks." })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative container mx-auto px-4 -mb-12 md:-mb-16 md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative -mt-20 md:-mt-24 rounded-2xl border border-border bg-card p-4 md:p-6 shadow-2xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tabs, { value: tab, onValueChange: (v) => setTab(v), className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "grid w-full max-w-xs grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "sale", children: "Buy" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "rent", children: "Rent" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSearch, className: "grid gap-3 md:grid-cols-[1fr_auto]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { placeholder: "Search by locality, landmark, or area in Purulia…", value: q, onChange: (e) => setQ(e.target.value), className: "h-12 pl-10 text-base" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "submit", size: "lg", className: "h-12 bg-orange text-orange-foreground hover:bg-orange/90", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4" }),
            " Search"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Popular:" }),
          ["Bhatbandh", "Hatuara", "Saheed Khudiram Road", "Ranchi Road", "Manbazar"].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/properties", search: {
            q: p
          }, className: "rounded-full border border-border px-2.5 py-1 hover:border-primary hover:text-primary", children: p }, p))
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto px-4 pt-32 pb-12 md:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-6 font-display text-2xl font-bold md:text-3xl", children: "Browse by category" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 sm:grid-cols-6", children: CATEGORIES.map(({
        icon: Icon,
        label,
        filter
      }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/properties", search: filter, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "flex flex-col items-center gap-2 p-4 transition-all hover:-translate-y-1 hover:shadow-lg hover:border-primary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-center", children: label })
      ] }) }, label)) })
    ] }),
    featured.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto px-4 py-12 md:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-end justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-orange", children: "Handpicked" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-1 font-display text-2xl font-bold md:text-3xl", children: "Featured Properties" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", className: "hidden md:inline-flex", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/properties", children: [
          "View all ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: featured.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PropertyCard, { property: p }, p.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary/40 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-end justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-orange", children: "Just listed" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-1 font-display text-2xl font-bold md:text-3xl", children: "Recent Properties" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", className: "hidden md:inline-flex", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/properties", children: [
          "View all ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
        ] }) })
      ] }),
      recent.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-10 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: "No listings yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Be the first to list your property on Purulia Properties." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "mt-5 bg-orange text-orange-foreground hover:bg-orange/90", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/post-property", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
          " Post your property"
        ] }) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: recent.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PropertyCard, { property: p, variant: "recent" }, p.id)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto px-4 py-16 md:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-orange", children: "Why choose us" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-1 font-display text-2xl font-bold md:text-3xl", children: "Purulia's most trusted property platform" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-5 md:grid-cols-3", children: [{
        icon: ShieldCheck,
        title: "Verified Listings",
        desc: "Every property is reviewed before going live. No fakes, no surprises."
      }, {
        icon: MapPin,
        title: "Hyper-local Focus",
        desc: "Built specifically for Purulia — every locality, every landmark."
      }, {
        icon: TrendingUp,
        title: "Direct Owner Contact",
        desc: "Talk directly with owners and brokers via WhatsApp or call."
      }].map(({
        icon: Icon,
        title,
        desc
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "mb-3 h-10 w-10 text-orange" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: desc })
      ] }, title)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary text-primary-foreground py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto grid grid-cols-2 gap-6 px-4 md:grid-cols-4 md:px-6 text-center", children: [{
      v: BUSINESS.stats.yearsExperience,
      l: "Years serving Purulia"
    }, {
      v: BUSINESS.stats.propertiesSold,
      l: "Properties closed"
    }, {
      v: BUSINESS.stats.happyClients,
      l: "Happy clients"
    }, {
      v: BUSINESS.stats.citiesServed,
      l: "Areas covered"
    }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl md:text-4xl font-extrabold text-orange", children: s.v }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs uppercase tracking-wider text-primary-foreground/80", children: s.l })
    ] }, s.l)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto px-4 py-16 md:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-orange", children: "Testimonials" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-1 font-display text-2xl font-bold md:text-3xl", children: "What our users say" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-3", children: TESTIMONIALS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 flex gap-1 text-orange", children: [...Array(5)].map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 fill-current" }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm leading-relaxed text-foreground/80", children: [
          '"',
          t.text,
          '"'
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-center gap-3 border-t border-border pt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold", children: t.name[0] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: t.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t.role })
          ] })
        ] })
      ] }, t.name)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container mx-auto px-4 pb-16 md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-[hsl(215_70%_18%)] p-10 md:p-14 text-center text-primary-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold md:text-4xl", children: "Have a property to sell or rent?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-3 max-w-xl text-primary-foreground/90", children: "List it free on Purulia Properties and reach thousands of genuine buyers and tenants." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "lg", className: "mt-7 bg-orange text-orange-foreground hover:bg-orange/90", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/post-property", children: [
        "Post Property Free ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
      ] }) })
    ] }) })
  ] });
}
export {
  HomePage as component
};
