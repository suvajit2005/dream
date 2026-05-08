import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { a as useAuth, u as useNavigate, s as supabase, H as Heart, B as Button, L as Link } from "./router-yDlmwWVK.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { a as PropertyCard } from "./PropertyCard-B1VEIoRY.js";
import { L as LoaderCircle } from "./loader-circle-CjxBbDNg.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./chevron-left-f62f2U9F.js";
function SavedPage() {
  const {
    user,
    loading: authLoading
  } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    if (!authLoading && !user) navigate({
      to: "/auth"
    });
  }, [user, authLoading, navigate]);
  reactExports.useEffect(() => {
    if (!user) return;
    setLoading(true);
    supabase.from("saved_properties").select("property_id").eq("user_id", user.id).then(async ({
      data,
      error
    }) => {
      if (error) {
        console.error("Failed to fetch saved properties:", error);
        setItems([]);
        setLoading(false);
        return;
      }
      const ids = (data ?? []).map((s) => s.property_id);
      if (!ids.length) {
        setItems([]);
        setLoading(false);
        return;
      }
      const {
        data: props
      } = await supabase.from("properties").select("id,title,description,property_type,listing_type,category,price,city,locality,address,pincode,latitude,longitude,bedrooms,bathrooms,area_sqft,furnishing,floor_number,total_floors,amenities,images,is_verified,is_featured,contact_phone,contact_whatsapp,owner_id,views,created_at").in("id", ids).eq("status", "active").eq("is_verified", true);
      setItems(props ?? []);
      setLoading(false);
    }).catch((err) => {
      console.error("Failed to fetch saved properties:", err);
      setItems([]);
      setLoading(false);
    });
  }, [user]);
  if (authLoading || !user) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-20 text-center md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mx-auto h-8 w-8 animate-spin text-primary" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10 md:px-6 md:py-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl bg-orange/10 text-orange", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-6 w-6" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-extrabold md:text-3xl", children: "Saved Properties" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          items.length,
          " ",
          items.length === 1 ? "property" : "properties",
          " saved."
        ] })
      ] })
    ] }),
    loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: [...Array(3)].map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3] animate-pulse rounded-xl bg-muted" }, i)) }) : items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "mt-8 p-10 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "mx-auto h-12 w-12 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display text-lg font-semibold", children: "Nothing saved yet" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Tap the heart icon on any listing to save it here." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "mt-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/properties", children: "Browse properties" }) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: items.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PropertyCard, { property: p }, p.id)) })
  ] });
}
export {
  SavedPage as component
};
