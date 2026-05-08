import { r as reactExports, U as jsxRuntimeExports, $ as Outlet } from "./worker-entry-CPmHJ1IX.js";
import { c as createLucideIcon, a as useAuth, u as useNavigate, d as cn, X, x as Menu, b as Building2, y as Settings, L as Link, B as Button, z as LogOut } from "./router-yDlmwWVK.js";
import { U as Users } from "./users-mCGW9k8z.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode);
function AdminLayout({ children }) {
  const { user, signOut, profile } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = reactExports.useState(true);
  const handleLogout = async () => {
    await signOut();
    navigate({ to: "/" });
  };
  const navItems = [
    { icon: ChartColumn, label: "Dashboard", href: "/admin" },
    { icon: Users, label: "Users", href: "/admin/users" },
    { icon: Building2, label: "Properties", href: "/admin/properties" },
    { icon: Settings, label: "Settings", href: "/admin/settings" }
  ];
  const displayName = profile?.display_name || user?.email || "Admin";
  const avatarLetter = displayName.charAt(0).toUpperCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen bg-slate-100/90 text-slate-900 dark:bg-transparent dark:text-slate-50", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "aside",
      {
        className: cn(
          "relative flex flex-col border-r border-white/10 bg-[linear-gradient(180deg,#0e47a1_0%,#0a387d_100%)] text-white shadow-[0_24px_60px_-24px_rgba(14,71,161,0.65)] transition-all duration-300 dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(2,6,23,0.92))] dark:shadow-[0_30px_70px_-30px_rgba(2,6,23,0.95)]",
          sidebarOpen ? "w-72" : "w-20"
        ),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-3xl border border-white/12 bg-white/8 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: cn("text-[11px] uppercase tracking-[0.2em] text-white/65", !sidebarOpen && "hidden"), children: "Control Center" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("mt-1 font-display text-xl font-semibold tracking-tight", !sidebarOpen && "hidden"), children: "Admin" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSidebarOpen((open) => !open),
                className: "inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-white/80 transition hover:bg-white/14 hover:text-white",
                "aria-label": sidebarOpen ? "Collapse sidebar" : "Expand sidebar",
                children: sidebarOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 18 })
              }
            )
          ] }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 space-y-2 px-4", children: navItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: item.href,
              className: cn(
                "group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white",
                !sidebarOpen && "justify-center px-0"
              ),
              activeProps: {
                className: "bg-white/16 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_32px_-24px_rgba(2,6,23,0.95)]"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/8 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition group-hover:bg-white/14", children: /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { size: 18 }) }),
                sidebarOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item.label })
              ]
            },
            item.href
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-white/10 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleLogout,
              variant: "ghost",
              className: "h-11 w-full justify-center gap-2 rounded-2xl border border-white/10 bg-white/8 text-white hover:bg-white/14 hover:text-white",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 18 }),
                sidebarOpen && "Logout"
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-1 flex-col overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "border-b border-slate-200/70 bg-white/88 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/52", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 px-6 py-4 lg:px-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400", children: "Purulia Properties" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-1 truncate font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50", children: "Admin Console" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden text-right sm:block", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400", children: "Signed in" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200", children: displayName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,hsl(var(--primary)),hsl(var(--orange)))] text-sm font-bold text-white shadow-[0_12px_30px_-14px_hsl(var(--primary)/0.8)]", children: avatarLetter })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-full max-w-7xl p-6 lg:p-8", children: children || /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }) })
    ] })
  ] });
}
const AdminContext = reactExports.createContext(void 0);
function AdminProvider({ children }) {
  const { profile, loading } = useAuth();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (!loading) {
      if (!profile || profile.role !== "admin") {
        navigate({ to: "/" });
      }
    }
  }, [profile, loading, navigate]);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-screen items-center justify-center bg-gray-50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-[#0e47a1] mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-600", children: "Loading..." })
    ] }) });
  }
  const isAdmin = profile?.role === "admin";
  if (!isAdmin) {
    return null;
  }
  const isSuperAdmin = profile?.role === "admin";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminContext.Provider, { value: { isAdmin, isSuperAdmin }, children });
}
function AdminLayoutComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }) });
}
export {
  AdminLayoutComponent as component
};
