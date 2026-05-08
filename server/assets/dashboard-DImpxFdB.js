import { N as useRouter, r as reactExports, U as jsxRuntimeExports, $ as Outlet } from "./worker-entry-CPmHJ1IX.js";
import { a as useAuth, u as useNavigate, i as getPropertiesByOwner, j as getSavedPropertiesCount, k as LayoutDashboard, B as Button, L as Link, P as Plus, b as Building2, H as Heart, l as deletePropertyById, t as toast } from "./router-yDlmwWVK.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { B as Badge, f as formatPrice } from "./PropertyCard-B1VEIoRY.js";
import { O as OwnerListingDialog } from "./OwnerListingDialog-Bw2oLDJy.js";
import { L as LoaderCircle } from "./loader-circle-CjxBbDNg.js";
import { E as Eye } from "./eye-BMNaZttp.js";
import { T as Trash2 } from "./trash-2-BGFszGmG.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./chevron-left-f62f2U9F.js";
import "./alert-tMfH7ZhE.js";
import "./checkbox-B9icwIhH.js";
import "./select-Dy2Vlw4t.js";
import "./input-CxeWrBUX.js";
import "./label-vLnIV8_B.js";
import "./textarea-Cp233vTm.js";
import "./triangle-alert-DktFyKhH.js";
import "./save-BvpZL-6F.js";
function useRouterState(opts) {
  const contextRouter = useRouter({ warn: opts?.router === void 0 });
  const router = opts?.router || contextRouter;
  {
    const state = router.stores.__store.get();
    return opts?.select ? opts.select(state) : state;
  }
}
function DashboardPage() {
  const {
    user,
    profile,
    loading: authLoading
  } = useAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({
    select: (state) => state.location.pathname
  });
  const [listings, setListings] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [savedCount, setSavedCount] = reactExports.useState(0);
  const [selectedListingId, setSelectedListingId] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!authLoading && !user) navigate({
      to: "/auth"
    });
  }, [user, authLoading, navigate]);
  reactExports.useEffect(() => {
    if (!user) return;
    setLoading(true);
    Promise.all([getPropertiesByOwner(user.id), getSavedPropertiesCount(user.id)]).then(([{
      data,
      error: listError
    }, {
      count,
      error: countError
    }]) => {
      if (listError) {
        console.error("Failed to fetch listings:", listError);
        setListings([]);
      } else {
        setListings(data ?? []);
      }
      if (countError) {
        console.error("Failed to fetch saved count:", countError);
        setSavedCount(0);
      } else {
        setSavedCount(count ?? 0);
      }
      setLoading(false);
    }).catch((err) => {
      console.error("Failed to fetch dashboard data:", err);
      setListings([]);
      setSavedCount(0);
      setLoading(false);
    });
  }, [user]);
  const deleteListing = async (id) => {
    if (!confirm("Delete this listing? This cannot be undone.")) return;
    const {
      error,
      cleanupError
    } = await deletePropertyById(id);
    if (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete listing");
      return;
    }
    setListings((l) => l.filter((p) => p.id !== id));
    if (selectedListingId === id) {
      setSelectedListingId(null);
    }
    if (cleanupError) {
      console.error("Property deleted but image cleanup failed:", cleanupError);
      toast.error("Listing deleted, but some storage images could not be removed");
      return;
    }
    toast.success("Listing deleted");
  };
  const syncListing = (property) => {
    setListings((current) => current.map((listing) => listing.id === property.id ? {
      ...listing,
      title: property.title,
      price: property.price,
      listing_type: property.listing_type,
      property_type: property.property_type,
      city: property.city,
      locality: property.locality,
      images: property.images,
      status: property.status,
      views: property.views,
      is_featured: property.is_featured,
      created_at: property.created_at
    } : listing));
  };
  if (authLoading || !user) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-20 text-center md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mx-auto h-8 w-8 animate-spin text-primary" }) });
  }
  if (pathname !== "/dashboard") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {});
  }
  const totalViews = listings.reduce((sum, l) => sum + (l.views ?? 0), 0);
  const activeCount = listings.filter((l) => l.status === "active").length;
  const pendingCount = listings.filter((l) => l.status === "pending").length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10 md:px-6 md:py-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl font-extrabold md:text-3xl", children: [
            "Welcome back",
            profile?.display_name ? `, ${profile.display_name.split(" ")[0]}` : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage your listings and saved properties." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "bg-orange text-orange-foreground hover:bg-orange/90", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/post-property", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " Post a property"
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "My listings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-3xl font-extrabold", children: listings.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 text-xs text-muted-foreground", children: [
          activeCount,
          " active, ",
          pendingCount,
          " pending approval"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Total views" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-3xl font-extrabold text-primary", children: totalViews }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-muted-foreground", children: "across all listings" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Saved properties" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-3xl font-extrabold text-orange", children: savedCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard/saved", className: "mt-1 text-xs text-primary hover:underline", children: "View all →" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Profile" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-base font-semibold", children: profile?.display_name ?? "Your profile" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: profile?.email ?? "No email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: profile?.phone ?? "No phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "capitalize", children: profile?.role ?? "buyer" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "link", className: "mt-3 block text-xs text-primary hover:underline", onClick: () => window.location.assign("/dashboard/profile"), children: "Edit profile →" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold", children: "My Listings" }),
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid gap-4 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-32 animate-pulse rounded-xl bg-muted" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-32 animate-pulse rounded-xl bg-muted" })
      ] }) : listings.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "mt-4 p-10 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "mx-auto h-12 w-12 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display text-lg font-semibold", children: "No listings yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Post your first property to start receiving enquiries." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "mt-5 bg-orange text-orange-foreground hover:bg-orange/90", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/post-property", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
          " Post a property"
        ] }) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 space-y-3", children: listings.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "flex flex-col gap-4 p-4 sm:flex-row sm:items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/properties/$id", params: {
          id: l.id
        }, className: "aspect-video w-full shrink-0 overflow-hidden rounded-md bg-muted sm:h-24 sm:w-32", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: l.images[0] || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400", alt: l.title, className: "h-full w-full object-cover" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/properties/$id", params: {
              id: l.id
            }, className: "font-display text-base font-semibold hover:text-primary line-clamp-1", children: l.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: l.status === "active" ? "default" : "secondary", className: "capitalize", children: l.status }),
            l.is_featured && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-orange text-orange-foreground", children: "Featured" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-muted-foreground", children: [l.locality, l.city].filter(Boolean).join(", ") }),
          l.status === "pending" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-amber-600", children: "Waiting for admin approval before it appears publicly." }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex flex-wrap items-center gap-4 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-orange", children: formatPrice(l.price, l.listing_type) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-3.5 w-3.5" }),
              " ",
              l.views ?? 0,
              " views"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", onClick: () => setSelectedListingId(l.id), children: "View" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", onClick: () => deleteListing(l.id), className: "text-destructive hover:bg-destructive hover:text-destructive-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" }) })
        ] })
      ] }, l.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid gap-4 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-primary/5 border-primary/20 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-6 w-6 text-orange" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display text-base font-semibold", children: "Saved Properties" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-muted-foreground", children: [
          savedCount,
          " ",
          savedCount === 1 ? "property" : "properties",
          " saved."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "sm", variant: "outline", className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard/saved", children: "View saved" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: "Need help?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Our team is here to help you list and sell faster." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "sm", variant: "outline", className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: "Contact support" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(OwnerListingDialog, { listingId: selectedListingId, open: selectedListingId != null, ownerId: user.id, onOpenChange: (open) => {
      if (!open) {
        setSelectedListingId(null);
      }
    }, onSaved: syncListing }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {})
  ] });
}
export {
  DashboardPage as component
};
