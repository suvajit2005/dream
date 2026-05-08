import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { c as createLucideIcon, R as Route, s as supabase, S as Search, B as Button, X, L as Link, P as Plus } from "./router-yDlmwWVK.js";
import { I as Input } from "./input-CxeWrBUX.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Dy2Vlw4t.js";
import { P as PropertyMap, a as PropertyCard } from "./PropertyCard-B1VEIoRY.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./card-BE7GWJg0.js";
import "./chevron-left-f62f2U9F.js";
import "./loader-circle-CjxBbDNg.js";
const __iconNode$2 = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
];
const LayoutGrid = createLucideIcon("layout-grid", __iconNode$2);
const __iconNode$1 = [
  [
    "path",
    {
      d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
      key: "169xi5"
    }
  ],
  ["path", { d: "M15 5.764v15", key: "1pn4in" }],
  ["path", { d: "M9 3.236v15", key: "1uimfh" }]
];
const Map = createLucideIcon("map", __iconNode$1);
const __iconNode = [
  ["path", { d: "M10 5H3", key: "1qgfaw" }],
  ["path", { d: "M12 19H3", key: "yhmn1j" }],
  ["path", { d: "M14 3v4", key: "1sua03" }],
  ["path", { d: "M16 17v4", key: "1q0r14" }],
  ["path", { d: "M21 12h-9", key: "1o4lsq" }],
  ["path", { d: "M21 19h-5", key: "1rlt1p" }],
  ["path", { d: "M21 5h-7", key: "1oszz2" }],
  ["path", { d: "M8 10v4", key: "tgpxqk" }],
  ["path", { d: "M8 12H3", key: "a7s4jb" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
const PROPERTY_CATEGORY_OPTIONS = [
  {
    value: "apartment",
    label: "Apartment / Flat",
    type: "residential",
    aliases: ["apartment", "Apartment / Flat", "apartment / flat", "flat"]
  },
  {
    value: "house",
    label: "House",
    type: "residential",
    aliases: ["house", "House", "independent house"]
  },
  {
    value: "villa",
    label: "Villa",
    type: "residential",
    aliases: ["villa", "Villa", "House / Villa", "house / villa"]
  },
  {
    value: "plot",
    label: "Plot / Land",
    type: "residential",
    aliases: ["plot", "Plot / Land", "plot / land", "land"]
  },
  {
    value: "pg",
    label: "PG / Hostel",
    type: "residential",
    aliases: ["pg", "PG / Hostel", "pg / hostel", "hostel"]
  },
  {
    value: "office",
    label: "Office",
    type: "commercial",
    aliases: ["office", "Office", "offices"]
  },
  {
    value: "shop",
    label: "Shop / Showroom",
    type: "commercial",
    aliases: ["shop", "Shop / Showroom", "shop / showroom", "showroom", "shops"]
  },
  {
    value: "warehouse",
    label: "Warehouse",
    type: "commercial",
    aliases: ["warehouse", "Warehouse", "warehouses"]
  },
  {
    value: "industrial",
    label: "Industrial",
    type: "commercial",
    aliases: ["industrial", "Industrial"]
  }
];
function normalizeCategoryValue(value) {
  return value.trim().toLowerCase();
}
function getPropertyCategoryOption(category) {
  if (!category) {
    return void 0;
  }
  const normalizedCategory = normalizeCategoryValue(category);
  return PROPERTY_CATEGORY_OPTIONS.find(
    (option) => option.value === normalizedCategory || option.aliases.some((alias) => normalizeCategoryValue(alias) === normalizedCategory)
  );
}
function getPropertyCategoryQueryValues(category) {
  const option = getPropertyCategoryOption(category);
  if (!option) {
    return category ? [category] : [];
  }
  return [...new Set(option.aliases)];
}
const PRICE_MIN = 0;
const PRICE_MAX = 5e5;
function PropertiesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [items, setItems] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [view, setView] = reactExports.useState("grid");
  const activeCategory = getPropertyCategoryOption(search.category);
  const availableCategories = search.type ? PROPERTY_CATEGORY_OPTIONS.filter((option) => option.type === search.type) : PROPERTY_CATEGORY_OPTIONS;
  const [priceRange, setPriceRange] = reactExports.useState([search.minPrice ?? PRICE_MIN, search.maxPrice ?? PRICE_MAX]);
  reactExports.useEffect(() => {
    setLoading(true);
    let q = supabase.from("properties").select("id,title,description,property_type,listing_type,category,price,city,locality,address,pincode,latitude,longitude,bedrooms,bathrooms,area_sqft,furnishing,floor_number,total_floors,amenities,images,is_verified,is_featured,contact_phone,contact_whatsapp,owner_id,views,created_at").eq("status", "active").eq("is_verified", true);
    if (search.type) q = q.eq("property_type", search.type);
    if (search.listing) q = q.eq("listing_type", search.listing);
    if (search.category) {
      const categoryQueryValues = getPropertyCategoryQueryValues(search.category);
      if (categoryQueryValues.length > 1) {
        q = q.in("category", categoryQueryValues);
      } else if (categoryQueryValues.length === 1) {
        q = q.ilike("category", categoryQueryValues[0]);
      }
      if (activeCategory && !search.type) {
        q = q.eq("property_type", activeCategory.type);
      }
    }
    if (search.beds > 0) q = q.gte("bedrooms", search.beds);
    if (search.minPrice != null) q = q.gte("price", search.minPrice);
    if (search.maxPrice != null) q = q.lte("price", search.maxPrice);
    if (search.q) q = q.or(`title.ilike.%${search.q}%,locality.ilike.%${search.q}%,city.ilike.%${search.q}%,description.ilike.%${search.q}%`);
    if (search.sort === "price-asc") q = q.order("price", {
      ascending: true
    });
    else if (search.sort === "price-desc") q = q.order("price", {
      ascending: false
    });
    else q = q.order("created_at", {
      ascending: false
    });
    q.limit(60).then(({
      data
    }) => {
      setItems(data ?? []);
      setLoading(false);
    }).catch((err) => {
      console.error("Failed to fetch properties:", err);
      setItems([]);
      setLoading(false);
    });
  }, [search.q, search.type, search.listing, search.category, search.beds, search.minPrice, search.maxPrice, search.sort]);
  reactExports.useEffect(() => {
    setPriceRange([search.minPrice ?? PRICE_MIN, search.maxPrice ?? PRICE_MAX]);
  }, [search.minPrice, search.maxPrice]);
  const update = (patch) => {
    navigate({
      search: (prev) => ({
        ...prev,
        ...patch
      })
    });
  };
  const hasFilters = search.q || search.type || search.listing || search.beds > 0 || search.category || search.minPrice != null || search.maxPrice != null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-gradient-to-br from-primary to-[hsl(215_70%_18%)] text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10 md:px-6 md:py-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-orange", children: "Properties" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-2 font-display text-3xl font-extrabold md:text-4xl", children: [
        search.listing === "rent" ? "Properties for Rent" : search.listing === "sale" ? "Properties for Sale" : "All Properties",
        " in Purulia"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 max-w-xl text-primary-foreground/85 text-sm", children: loading ? "Loading…" : `${items.length} ${items.length === 1 ? "property" : "properties"} available.` })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto px-4 py-8 md:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 rounded-xl border border-border bg-card p-4 shadow-sm md:p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 md:grid-cols-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs font-semibold text-muted-foreground", children: "Search" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { className: "pl-9", placeholder: "Locality, landmark, title…", value: search.q, onChange: (e) => update({
                q: e.target.value
              }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs font-semibold text-muted-foreground", children: "Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: search.type ?? "any", onValueChange: (v) => {
              const nextType = v === "any" ? void 0 : v;
              update({
                type: nextType,
                category: nextType && activeCategory && activeCategory.type !== nextType ? void 0 : search.category
              });
            }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "any", children: "Any" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "residential", children: "Residential" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "commercial", children: "Commercial" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs font-semibold text-muted-foreground", children: "Listing" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: search.listing ?? "any", onValueChange: (v) => update({
              listing: v === "any" ? void 0 : v
            }), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "any", children: "Any" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "sale", children: "For Sale" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "rent", children: "For Rent" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs font-semibold text-muted-foreground", children: "Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: activeCategory?.value ?? "any", onValueChange: (v) => {
              if (v === "any") {
                update({
                  category: void 0
                });
                return;
              }
              const selectedCategory = PROPERTY_CATEGORY_OPTIONS.find((option) => option.value === v);
              if (!selectedCategory) {
                return;
              }
              update({
                category: selectedCategory.value,
                type: selectedCategory.type
              });
            }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "any", children: "Any" }),
                availableCategories.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: option.value, children: option.label }, option.value))
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs font-semibold text-muted-foreground", children: "Price range (₹)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 sm:grid-cols-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", min: 0, placeholder: "Min", value: search.minPrice ?? "", onChange: (e) => update({
                minPrice: e.target.value ? Number(e.target.value) : void 0
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", min: 0, placeholder: "Max", value: search.maxPrice ?? "", onChange: (e) => update({
                maxPrice: e.target.value ? Number(e.target.value) : void 0
              }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs font-semibold text-muted-foreground", children: "Min Beds" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: String(search.beds), onValueChange: (v) => update({
              beds: Number(v)
            }), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "0", children: "Any" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "1", children: "1+" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "2", children: "2+" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "3", children: "3+" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "4", children: "4+" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "5", children: "5+" })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "h-4 w-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sort by" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: search.sort, onValueChange: (v) => update({
              sort: v
            }), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8 w-[180px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "newest", children: "Newest first" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "price-asc", children: "Price: low to high" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "price-desc", children: "Price: high to low" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex rounded-md border border-border p-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setView("grid"), className: `flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition ${view === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "h-3.5 w-3.5" }),
                " Grid"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setView("map"), className: `flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition ${view === "map" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Map, { className: "h-3.5 w-3.5" }),
                " Map"
              ] })
            ] }),
            hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", size: "sm", onClick: () => navigate({
              search: {
                q: "",
                type: void 0,
                listing: void 0,
                beds: 0,
                minPrice: void 0,
                maxPrice: void 0,
                sort: "newest",
                category: void 0
              }
            }), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }),
              " Clear"
            ] })
          ] })
        ] })
      ] }),
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: [...Array(6)].map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3] animate-pulse rounded-xl bg-muted" }, i)) }) : items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-dashed border-border py-20 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: "No properties match your search" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Try adjusting your filters or be the first to post one." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex justify-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: "Contact us" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "bg-orange text-orange-foreground hover:bg-orange/90", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/post-property", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            " Post Property"
          ] }) })
        ] })
      ] }) : view === "map" ? /* @__PURE__ */ jsxRuntimeExports.jsx(PropertyMap, { properties: items, height: 600 }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: items.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PropertyCard, { property: p }, p.id)) })
    ] })
  ] });
}
export {
  PropertiesPage as component
};
