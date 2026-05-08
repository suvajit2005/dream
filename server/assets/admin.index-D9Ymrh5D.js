import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { c as createLucideIcon, b as Building2, d as cn, y as Settings, L as Link, t as toast } from "./router-yDlmwWVK.js";
import { a as adminPageTitleClass, b as adminPageDescriptionClass, c as adminSurfaceClass, d as adminActionTileClass } from "./adminTheme-BtYnlkXj.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { g as getDashboardStats } from "./admin-DFIz-xqb.js";
import { U as Users } from "./users-mCGW9k8z.js";
import { C as CircleCheckBig } from "./circle-check-big-ChCFVqFD.js";
import { T as TrendingUp } from "./trending-up-Bm36pz8n.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
];
const Clock = createLucideIcon("clock", __iconNode);
function AdminDashboard() {
  const [stats, setStats] = reactExports.useState({
    totalUsers: 0,
    totalProperties: 0,
    activeListings: 0,
    pendingApprovals: 0,
    soldRented: 0
  });
  const [loading, setLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch stats:", error);
        toast.error("Failed to load dashboard stats");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);
  const statCards = [{
    label: "Total Users",
    value: stats.totalUsers,
    icon: Users,
    iconClass: "bg-blue-500/15 text-blue-700 dark:bg-blue-500/18 dark:text-blue-200",
    glowClass: "from-blue-500/14 via-blue-500/0 to-transparent"
  }, {
    label: "Total Properties",
    value: stats.totalProperties,
    icon: Building2,
    iconClass: "bg-orange-500/15 text-orange-700 dark:bg-orange-500/18 dark:text-orange-200",
    glowClass: "from-orange-500/14 via-orange-500/0 to-transparent"
  }, {
    label: "Active Listings",
    value: stats.activeListings,
    icon: CircleCheckBig,
    iconClass: "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/18 dark:text-emerald-200",
    glowClass: "from-emerald-500/14 via-emerald-500/0 to-transparent"
  }, {
    label: "Pending Approval",
    value: stats.pendingApprovals,
    icon: Clock,
    iconClass: "bg-amber-500/15 text-amber-700 dark:bg-amber-500/18 dark:text-amber-200",
    glowClass: "from-amber-500/14 via-amber-500/0 to-transparent"
  }];
  const detailCards = [{
    title: "Pending Approvals",
    value: stats.pendingApprovals,
    body: "Properties waiting for verification before they go live.",
    valueClass: "text-amber-600 dark:text-amber-200",
    accentClass: "from-amber-500/12 via-transparent to-transparent"
  }, {
    title: "Sold or Rented",
    value: stats.soldRented,
    body: "Completed transactions tracked by the admin workflow.",
    valueClass: "text-emerald-600 dark:text-emerald-200",
    accentClass: "from-emerald-500/12 via-transparent to-transparent"
  }];
  const quickActions = [{
    title: "Manage Users",
    to: "/admin/users",
    icon: Users,
    iconClass: "bg-blue-500/12 text-blue-700 dark:bg-blue-500/18 dark:text-blue-200"
  }, {
    title: "Manage Properties",
    to: "/admin/properties",
    icon: Building2,
    iconClass: "bg-orange-500/12 text-orange-700 dark:bg-orange-500/18 dark:text-orange-200"
  }, {
    title: "Approvals",
    to: "/admin/properties",
    icon: Clock,
    iconClass: "bg-amber-500/12 text-amber-700 dark:bg-amber-500/18 dark:text-amber-200"
  }, {
    title: "Settings",
    to: "/admin/settings",
    icon: Settings,
    iconClass: "bg-slate-500/12 text-slate-700 dark:bg-slate-500/18 dark:text-slate-200"
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: adminPageTitleClass, children: "Dashboard" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: adminPageDescriptionClass, children: "A cleaner snapshot of users, listings, and approvals across the platform." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-3 rounded-2xl border border-slate-200/75 bg-white/85 px-4 py-3 text-sm text-slate-600 shadow-sm dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-300", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:bg-primary/15 dark:text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 18 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-slate-900 dark:text-slate-50", children: "Live activity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400", children: "Admin overview" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4", children: statCards.map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: cn(adminSurfaceClass, "relative overflow-hidden p-6 transition duration-200 hover:-translate-y-0.5"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("pointer-events-none absolute inset-0 bg-gradient-to-br opacity-90", stat.glowClass) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-start justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-slate-500 dark:text-slate-300", children: stat.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: cn("mt-4 text-4xl font-bold tracking-tight text-slate-950 dark:text-white", loading && "animate-pulse"), children: stat.value })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("inline-flex h-14 w-14 items-center justify-center rounded-2xl", stat.iconClass), children: /* @__PURE__ */ jsxRuntimeExports.jsx(stat.icon, { size: 24 }) })
      ] })
    ] }, stat.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-6 xl:grid-cols-2", children: detailCards.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: cn(adminSurfaceClass, "relative overflow-hidden p-6"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("pointer-events-none absolute inset-0 bg-gradient-to-br", card.accentClass) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-slate-900 dark:text-slate-50", children: card.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: cn("mt-4 text-4xl font-bold tracking-tight", card.valueClass), children: card.value }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 max-w-md text-sm text-slate-600 dark:text-slate-300", children: card.body })
      ] })
    ] }, card.title)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: cn(adminSurfaceClass, "p-6"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-slate-900 dark:text-slate-50", children: "Quick Actions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-slate-600 dark:text-slate-300", children: "Jump straight into the most common admin tasks." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4", children: quickActions.map((action) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: action.to, className: adminActionTileClass, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("inline-flex h-12 w-12 items-center justify-center rounded-2xl", action.iconClass), children: /* @__PURE__ */ jsxRuntimeExports.jsx(action.icon, { size: 22 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-slate-900 dark:text-slate-100", children: action.title })
      ] }, action.title)) })
    ] })
  ] });
}
export {
  AdminDashboard as component
};
