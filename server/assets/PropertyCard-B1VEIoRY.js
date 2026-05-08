import { U as jsxRuntimeExports, r as reactExports } from "./worker-entry-CPmHJ1IX.js";
import { c as createLucideIcon, d as cn, a8 as cva, L as Link, B as Button, e as ChevronRight, T as Dialog, V as DialogContent, X, a as useAuth, s as supabase, W as DialogHeader, Y as DialogTitle, a3 as DialogDescription, b as Building2, n as BUSINESS, M as MapPin, p as MessageCircle, w as whatsappLink, m as Phone, H as Heart, t as toast, u as useNavigate } from "./router-yDlmwWVK.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { C as ChevronLeft } from "./chevron-left-f62f2U9F.js";
import { L as LoaderCircle } from "./loader-circle-CjxBbDNg.js";
const __iconNode$4 = [
  [
    "path",
    {
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const BadgeCheck = createLucideIcon("badge-check", __iconNode$4);
const __iconNode$3 = [
  ["path", { d: "M10 4 8 6", key: "1rru8s" }],
  ["path", { d: "M17 19v2", key: "ts1sot" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ["path", { d: "M7 19v2", key: "12npes" }],
  [
    "path",
    {
      d: "M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",
      key: "14ym8i"
    }
  ]
];
const Bath = createLucideIcon("bath", __iconNode$3);
const __iconNode$2 = [
  ["path", { d: "M2 4v16", key: "vw9hq8" }],
  ["path", { d: "M2 8h18a2 2 0 0 1 2 2v10", key: "1dgv2r" }],
  ["path", { d: "M2 17h20", key: "18nfp3" }],
  ["path", { d: "M6 8v9", key: "1yriud" }]
];
const Bed = createLucideIcon("bed", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "M8 3H5a2 2 0 0 0-2 2v3", key: "1dcmit" }],
  ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3", key: "1e4gt3" }],
  ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3", key: "wsl5sc" }],
  ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3", key: "18trek" }]
];
const Maximize = createLucideIcon("maximize", __iconNode$1);
const __iconNode = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode);
const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
        outline: "text-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({ className, variant, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn(badgeVariants({ variant }), className), ...props });
}
const PURULIA_CENTER = [23.3322, 86.3616];
function PropertyMap({ properties, height = 480 }) {
  const [mounted, setMounted] = reactExports.useState(false);
  const [mod, setMod] = reactExports.useState(null);
  reactExports.useEffect(() => {
    let cancelled = false;
    (async () => {
      const [rl, leaflet] = await Promise.all([
        import("./index-C9Ruhk7w.js"),
        import("./leaflet-src-Bz2lvKQN.js").then((n) => n.l)
      ]);
      const L = leaflet.default;
      L.Marker.prototype.options.icon = L.icon({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });
      if (!cancelled) {
        setMod({
          MapContainer: rl.MapContainer,
          TileLayer: rl.TileLayer,
          Marker: rl.Marker,
          Popup: rl.Popup
        });
        setMounted(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  const withCoords = properties.filter((p) => p.latitude != null && p.longitude != null);
  const center = withCoords.length ? [Number(withCoords[0].latitude), Number(withCoords[0].longitude)] : PURULIA_CENTER;
  if (!mounted || !mod) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted/30 text-sm text-muted-foreground",
        style: { height },
        children: "Loading map…"
      }
    );
  }
  const { MapContainer, TileLayer, Marker, Popup } = mod;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-2xl border border-border", style: { height }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    MapContainer,
    {
      center,
      zoom: withCoords.length ? 13 : 12,
      style: { height: "100%", width: "100%" },
      scrollWheelZoom: false,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TileLayer,
          {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          }
        ),
        withCoords.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Marker, { position: [Number(p.latitude), Number(p.longitude)], children: /* @__PURE__ */ jsxRuntimeExports.jsx(Popup, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[180px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: p.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-600", children: [p.locality, p.city].filter(Boolean).join(", ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-bold", style: { color: "hsl(35 100% 45%)" }, children: formatPrice(p.price, p.listing_type) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/properties/$id",
              params: { id: p.id },
              className: "mt-2 inline-block text-xs text-blue-700 underline",
              children: "View details →"
            }
          )
        ] }) }) }, p.id))
      ]
    }
  ) });
}
function ImageCarousel({ images, title }) {
  const [currentIndex, setCurrentIndex] = reactExports.useState(0);
  const [isFullscreen, setIsFullscreen] = reactExports.useState(false);
  const navButtonClass = "h-11 w-11 rounded-full border border-white/25 bg-background/88 text-foreground shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:bg-background dark:border-orange/45 dark:bg-[hsl(var(--background)/0.82)] dark:text-primary dark:shadow-[0_0_22px_hsl(var(--primary)/0.28)] dark:hover:border-orange dark:hover:text-orange";
  if (!images || images.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[16/10] w-full rounded-2xl border border-border bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-medium", children: "No images available" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", children: "Property images will be added soon" })
    ] }) });
  }
  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  const goToImage = (index) => {
    setCurrentIndex(index);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-2xl border border-border bg-muted", children: [
      images.length > 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-background/94 px-4 py-4 backdrop-blur-md dark:bg-[hsl(var(--background)/0.96)] sm:px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[16/10] overflow-hidden rounded-xl border border-border/70 bg-muted", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: images[currentIndex],
              alt: `${title} - Image ${currentIndex + 1}`,
              className: "h-full w-full object-cover cursor-pointer",
              onClick: () => setIsFullscreen(true)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 right-4 z-10 rounded-full bg-black/72 px-3 py-1 text-sm font-medium text-white shadow-lg", children: [
            currentIndex + 1,
            " / ",
            images.length
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute inset-y-0 left-0 right-0 top-1/2 z-10 flex -translate-y-1/2 items-center justify-between px-1 sm:px-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "secondary",
              size: "icon",
              type: "button",
              className: `pointer-events-auto ${navButtonClass}`,
              onClick: prevImage,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-5 w-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "secondary",
              size: "icon",
              type: "button",
              className: `pointer-events-auto ${navButtonClass}`,
              onClick: nextImage,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-5 w-5" })
            }
          )
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative aspect-[16/10]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: images[currentIndex],
          alt: `${title} - Image ${currentIndex + 1}`,
          className: "h-full w-full object-cover cursor-pointer",
          onClick: () => setIsFullscreen(true)
        }
      ) }),
      images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto border-t border-border/70 bg-background/92 p-4 backdrop-blur-md dark:bg-[hsl(var(--background)/0.94)]", children: images.map((src, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => goToImage(index),
          className: `h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 transition-all ${index === currentIndex ? "border-orange ring-2 ring-primary/30 shadow-[0_0_18px_hsl(var(--primary)/0.24)]" : "border-transparent opacity-75 hover:border-primary/40 hover:opacity-100"}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src,
              alt: `Thumbnail ${index + 1}`,
              className: "h-full w-full object-cover"
            }
          )
        },
        src
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: isFullscreen, onOpenChange: setIsFullscreen, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogContent, { className: "max-w-7xl h-[90vh] p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: images[currentIndex],
          alt: `${title} - Image ${currentIndex + 1}`,
          className: "h-full w-full object-contain"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "secondary",
          size: "icon",
          type: "button",
          className: "absolute right-4 top-4 z-10 h-11 w-11 rounded-full border border-white/20 bg-black/58 text-white backdrop-blur-md hover:bg-black/76",
          onClick: () => setIsFullscreen(false),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" })
        }
      ),
      images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute inset-x-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-between sm:inset-x-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "secondary",
            size: "icon",
            type: "button",
            className: "pointer-events-auto h-12 w-12 rounded-full border border-white/20 bg-black/58 text-white backdrop-blur-md hover:scale-105 hover:bg-black/76",
            onClick: prevImage,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-6 w-6" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "secondary",
            size: "icon",
            type: "button",
            className: "pointer-events-auto h-12 w-12 rounded-full border border-white/20 bg-black/58 text-white backdrop-blur-md hover:scale-105 hover:bg-black/76",
            onClick: nextImage,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-6 w-6" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/72 px-4 py-2 text-sm font-medium text-white shadow-lg", children: [
        currentIndex + 1,
        " of ",
        images.length
      ] }),
      images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto rounded-lg border border-white/10 bg-black/56 p-2 backdrop-blur-md", children: images.map((src, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => goToImage(index),
          className: `h-12 w-20 shrink-0 overflow-hidden rounded border-2 transition-all ${index === currentIndex ? "border-orange shadow-[0_0_18px_rgba(255,153,51,0.45)]" : "border-transparent opacity-65 hover:border-white/35 hover:opacity-100"}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src,
              alt: `Thumbnail ${index + 1}`,
              className: "h-full w-full object-cover"
            }
          )
        },
        src
      )) })
    ] }) }) })
  ] });
}
function hasFullDetails(property) {
  return Boolean(
    property && typeof property.description === "string" && typeof property.created_at === "string" && Array.isArray(property.amenities)
  );
}
function PropertyDetailsDialog({
  propertyId,
  initialProperty,
  open,
  onOpenChange
}) {
  const { user } = useAuth();
  const [property, setProperty] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [saved, setSaved] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!open) {
      return;
    }
    if (hasFullDetails(initialProperty)) {
      setProperty(initialProperty);
      setLoading(false);
      return;
    }
    setLoading(true);
    supabase.from("properties").select("*").eq("id", propertyId).maybeSingle().then(({ data, error }) => {
      if (error) {
        console.error("Failed to fetch property:", error);
        setProperty(null);
      } else {
        setProperty(data);
        if (data) {
          supabase.from("properties").update({ views: (data.views ?? 0) + 1 }).eq("id", propertyId).catch((err) => console.error("Failed to update views:", err));
        }
      }
      setLoading(false);
    }).catch((err) => {
      console.error("Failed to fetch property:", err);
      setProperty(null);
      setLoading(false);
    });
  }, [initialProperty, open, propertyId]);
  reactExports.useEffect(() => {
    if (!user || !property || !open) {
      setSaved(false);
      return;
    }
    supabase.from("saved_properties").select("property_id").eq("user_id", user.id).eq("property_id", property.id).maybeSingle().then(({ data, error }) => {
      if (error) {
        console.error("Failed to check saved status:", error);
      }
      setSaved(!!data);
    }).catch((err) => {
      console.error("Failed to check saved status:", err);
      setSaved(false);
    });
  }, [user, property, open]);
  const toggleSave = async () => {
    if (!user || !property) {
      toast.error("Please log in to save");
      return;
    }
    try {
      if (saved) {
        await supabase.from("saved_properties").delete().eq("user_id", user.id).eq("property_id", property.id);
        setSaved(false);
        toast.success("Removed from saved");
      } else {
        await supabase.from("saved_properties").insert({
          user_id: user.id,
          property_id: property.id
        });
        setSaved(true);
        toast.success("Saved");
      }
    } catch (err) {
      console.error("Failed to toggle save:", err);
      toast.error("Failed to save property");
    }
  };
  const share = async () => {
    if (!property) {
      return;
    }
    const url = `${window.location.origin}/properties/${property.id}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: property.title, url });
      } catch {
        return;
      }
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard");
    }
  };
  const renderContent = () => {
    if (loading) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-[320px] items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }) });
    }
    if (!property) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-[320px] flex-col items-center justify-center text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-12 w-12 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-display text-2xl font-bold", children: "Property not found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 max-w-md text-sm text-muted-foreground", children: "This listing may have been removed or is no longer active." })
      ] });
    }
    const phone = property.contact_phone || BUSINESS.phoneRaw;
    const wa = property.contact_whatsapp || BUSINESS.whatsapp;
    const locationLine = [property.locality, property.address, property.city, property.pincode].filter(Boolean).join(", ");
    const hasCoords = property.latitude != null && property.longitude != null;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.8fr)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ImageCarousel, { images: property.images, title: property.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary text-primary-foreground capitalize", children: [
            "For ",
            property.listing_type
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "bg-background/95 text-foreground capitalize", children: property.property_type }),
          property.is_verified ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-success text-success-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "mr-1 h-3 w-3" }),
            " Verified"
          ] }) : null,
          property.is_featured ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-orange text-orange-foreground", children: "Featured" }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-extrabold md:text-3xl", children: property.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-orange" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: locationLine || property.city })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left sm:text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl font-extrabold text-orange", children: formatPrice(property.price, property.listing_type) }),
            property.area_sqft ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              "Rs",
              Math.round(property.price / property.area_sqft).toLocaleString("en-IN"),
              "/ft²"
            ] }) : null
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-4", children: [
          property.bedrooms != null ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bed, { className: "h-5 w-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-lg font-bold", children: property.bedrooms }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Bedrooms" })
          ] }) : null,
          property.bathrooms != null ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bath, { className: "h-5 w-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-lg font-bold", children: property.bathrooms }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Bathrooms" })
          ] }) : null,
          property.area_sqft ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize, { className: "h-5 w-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-lg font-bold", children: property.area_sqft.toLocaleString("en-IN") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Sq. ft." })
          ] }) : null,
          property.furnishing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-5 w-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-lg font-bold capitalize", children: property.furnishing }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Furnishing" })
          ] }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: "About this property" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 whitespace-pre-line text-sm leading-relaxed text-foreground/85", children: property.description }),
          property.category || property.floor_number != null || property.total_floors != null ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid grid-cols-2 gap-4 border-t border-border pt-6 text-sm sm:grid-cols-3", children: [
            property.category ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Category" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium capitalize", children: property.category })
            ] }) : null,
            property.floor_number != null ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Floor" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium", children: [
                property.floor_number,
                property.total_floors ? ` of ${property.total_floors}` : ""
              ] })
            ] }) : null
          ] }) : null
        ] }),
        property.amenities.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: "Amenities" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: property.amenities.map((amenity) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "secondary",
              className: "px-3 py-1.5 text-sm font-normal capitalize",
              children: amenity
            },
            amenity
          )) })
        ] }) : null,
        hasCoords ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden p-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: "Location" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: locationLine })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PropertyMap,
            {
              properties: [
                {
                  id: property.id,
                  title: property.title,
                  property_type: property.property_type,
                  listing_type: property.listing_type,
                  price: property.price,
                  city: property.city,
                  locality: property.locality,
                  bedrooms: property.bedrooms,
                  bathrooms: property.bathrooms,
                  area_sqft: property.area_sqft,
                  images: property.images,
                  latitude: property.latitude,
                  longitude: property.longitude
                }
              ],
              height: 320
            }
          )
        ] }) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Contact owner" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "w-full bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: whatsappLink(
                  `Hi! I'm interested in "${property.title}" listed on Purulia Properties.`,
                  wa
                ),
                target: "_blank",
                rel: "noreferrer",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "mr-2 h-4 w-4" }),
                  " WhatsApp"
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", className: "w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `tel:${phone}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "mr-2 h-4 w-4" }),
              " Call now"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", onClick: toggleSave, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: cn("h-4 w-4", saved && "fill-destructive text-destructive") }),
                " ",
                saved ? "Saved" : "Save"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", onClick: share, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-4 w-4" }),
                " Share"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "ghost", className: "w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/properties/$id", params: { id: property.id }, onClick: () => onOpenChange(false), children: "Open full page" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 border-t border-border pt-4 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Listed" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: new Date(property.created_at).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Views" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: property.views ?? 0 })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-primary/20 bg-primary/5 p-5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold text-primary", children: "Trusted by Purulia" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Every listing is moderated. Report any issues and our team will investigate within 24 hours." })
        ] })
      ] })
    ] });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "property-details-dialog w-[min(96vw,1320px)] max-w-none gap-0 overflow-hidden border-border/70 bg-background p-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { className: "sr-only", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: property?.title || "Property details" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { children: "Detailed property information, images, pricing, amenities, and contact actions." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-[88vh] overflow-y-auto p-4 sm:p-6", children: renderContent() })
  ] }) });
}
function formatPrice(price, listing) {
  const inLakhs = price >= 1e5;
  const inCrores = price >= 1e7;
  const formatted = inCrores ? `₹${(price / 1e7).toFixed(2)} Cr` : inLakhs ? `₹${(price / 1e5).toFixed(price >= 1e6 ? 1 : 2)} L` : `₹${price.toLocaleString("en-IN")}`;
  return listing === "rent" ? `${formatted}/mo` : formatted;
}
function PropertyCard({ property, variant = "default" }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [saved, setSaved] = reactExports.useState(false);
  const [detailsOpen, setDetailsOpen] = reactExports.useState(false);
  const cover = property.images?.[0] ?? "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80";
  const locationLine = [property.locality, property.city].filter(Boolean).join(", ");
  reactExports.useEffect(() => {
    if (!user) return;
    supabase.from("saved_properties").select("property_id").eq("user_id", user.id).eq("property_id", property.id).maybeSingle().then(({ data, error }) => {
      if (error) console.error("Failed to check saved status:", error);
      setSaved(!!data);
    }).catch((err) => {
      console.error("Failed to check saved status:", err);
      setSaved(false);
    });
  }, [user, property.id]);
  const toggleSave = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.error("Please log in to save properties");
      return;
    }
    try {
      if (saved) {
        await supabase.from("saved_properties").delete().eq("user_id", user.id).eq("property_id", property.id);
        setSaved(false);
        toast.success("Removed from saved");
      } else {
        await supabase.from("saved_properties").insert({ user_id: user.id, property_id: property.id });
        setSaved(true);
        toast.success("Saved");
      }
    } catch (err) {
      console.error("Failed to toggle save:", err);
      toast.error("Failed to save property");
    }
  };
  const phone = property.contact_phone || BUSINESS.phoneRaw;
  const wa = property.contact_whatsapp || BUSINESS.whatsapp;
  const isRecent = variant === "recent";
  const detailsPath = `/properties/${property.id}`;
  const openDetails = () => {
    if (!user) {
      navigate({
        to: "/auth",
        search: { redirect: detailsPath }
      });
      return;
    }
    setDetailsOpen(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: cn(
        "group relative flex h-full flex-col overflow-hidden border-border/60 transition-all hover:-translate-y-1 hover:shadow-xl",
        isRecent && "recent-property-card"
      ),
      children: [
        isRecent ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", className: "recent-property-card__glow" }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            role: "button",
            tabIndex: 0,
            onClick: openDetails,
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openDetails();
              }
            },
            className: "block relative aspect-[4/3] overflow-hidden bg-muted text-left",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: cover,
                  alt: property.title,
                  loading: "lazy",
                  className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute left-3 top-3 flex flex-wrap gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary text-primary-foreground hover:bg-primary capitalize", children: [
                  "For ",
                  property.listing_type
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "bg-background/90 text-foreground capitalize", children: property.property_type }),
                property.is_verified && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-success text-success-foreground hover:bg-success", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "h-3 w-3" }),
                  " Verified"
                ] })
              ] }),
              property.is_featured && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "absolute right-3 top-3 bg-orange text-orange-foreground hover:bg-orange", children: "Featured" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: toggleSave,
                  "aria-label": "Save property",
                  className: "absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 backdrop-blur hover:bg-background transition",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: cn("h-4 w-4", saved ? "fill-destructive text-destructive" : "text-foreground/70") })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 right-3 rounded-md bg-foreground/90 px-3 py-1.5 backdrop-blur", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-base font-bold text-orange", children: formatPrice(property.price, property.listing_type) }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: openDetails,
              className: "text-left",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold leading-tight line-clamp-1 transition-colors hover:text-primary", children: property.title })
            }
          ),
          locationLine && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-center gap-1.5 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 text-orange" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-clamp-1", children: locationLine })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-3 border-t border-border/60 pt-3 text-xs text-muted-foreground", children: [
            property.bedrooms ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bed, { className: "h-4 w-4 text-primary" }),
              " ",
              property.bedrooms
            ] }) : null,
            property.bathrooms ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bath, { className: "h-4 w-4 text-primary" }),
              " ",
              property.bathrooms
            ] }) : null,
            property.area_sqft ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize, { className: "h-4 w-4 text-primary" }),
              " ",
              property.area_sqft.toLocaleString("en-IN"),
              " ft²"
            ] }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "flex-1", size: "sm", onClick: openDetails, children: "View Details" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "sm", variant: "outline", className: "border-success/50 text-success hover:bg-success hover:text-success-foreground", "aria-label": "WhatsApp", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: whatsappLink(`Hi! I'm interested in "${property.title}".`, wa), target: "_blank", rel: "noreferrer", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "sm", variant: "outline", "aria-label": "Call", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `tel:${phone}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-4 w-4" }) }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PropertyDetailsDialog,
          {
            propertyId: property.id,
            initialProperty: property,
            open: detailsOpen,
            onOpenChange: setDetailsOpen
          }
        )
      ]
    }
  );
}
export {
  Badge as B,
  ImageCarousel as I,
  Maximize as M,
  PropertyMap as P,
  Share2 as S,
  PropertyCard as a,
  BadgeCheck as b,
  Bed as c,
  Bath as d,
  formatPrice as f
};
