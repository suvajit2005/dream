import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { d as cn, B as Button, t as toast } from "./router-yDlmwWVK.js";
import { a as adminPageTitleClass, b as adminPageDescriptionClass, p as adminFieldLabelClass, e as adminInputClass, c as adminSurfaceClass } from "./adminTheme-BtYnlkXj.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { I as Input } from "./input-CxeWrBUX.js";
import { S as ShieldCheck } from "./shield-check-CTrAbTNj.js";
import { T as TriangleAlert } from "./triangle-alert-DktFyKhH.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function SettingsPage() {
  const [settings, setSettings] = reactExports.useState({
    siteName: "Purulia Properties",
    contactEmail: "contact@puruliaproperties.com",
    supportPhone: "+91-XXXXX-XXXXX",
    commissionRate: 1,
    maxFeaturedListings: 5,
    maintenanceMode: false
  });
  const [saved, setSaved] = reactExports.useState(false);
  const handleChange = (field, value) => {
    setSettings((currentSettings) => ({
      ...currentSettings,
      [field]: value
    }));
    setSaved(false);
  };
  const handleSave = () => {
    toast.success("Settings saved successfully");
    setSaved(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: adminPageTitleClass, children: "Settings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: adminPageDescriptionClass, children: "Tune platform controls with better contrast and more comfortable spacing." })
      ] }),
      saved && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/18 dark:text-emerald-200", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 18 }),
        "Changes saved"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: cn(adminSurfaceClass, "p-6"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-slate-900 dark:text-slate-50", children: "General Settings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 grid grid-cols-1 gap-5 md:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: adminFieldLabelClass, children: "Site Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: settings.siteName, onChange: (e) => handleChange("siteName", e.target.value), className: cn("h-11 rounded-xl", adminInputClass) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: adminFieldLabelClass, children: "Contact Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "email", value: settings.contactEmail, onChange: (e) => handleChange("contactEmail", e.target.value), className: cn("h-11 rounded-xl", adminInputClass) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: adminFieldLabelClass, children: "Support Phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: settings.supportPhone, onChange: (e) => handleChange("supportPhone", e.target.value), className: cn("h-11 rounded-xl", adminInputClass) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: cn(adminSurfaceClass, "p-6"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-slate-900 dark:text-slate-50", children: "Monetization" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 grid grid-cols-1 gap-5 md:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: adminFieldLabelClass, children: "Commission Rate (%)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", value: settings.commissionRate, onChange: (e) => handleChange("commissionRate", Number.parseFloat(e.target.value) || 0), className: cn("h-11 rounded-xl", adminInputClass) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: adminFieldLabelClass, children: "Max Featured Listings Per User" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", value: settings.maxFeaturedListings, onChange: (e) => handleChange("maxFeaturedListings", Number.parseInt(e.target.value, 10) || 0), className: cn("h-11 rounded-xl", adminInputClass) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: cn(adminSurfaceClass, "p-6"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 md:flex-row md:items-center md:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-slate-900 dark:text-slate-50", children: "Maintenance Mode" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-slate-600 dark:text-slate-300", children: "Disable the platform for everyone except admins while work is in progress." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => handleChange("maintenanceMode", !settings.maintenanceMode), className: cn("inline-flex h-8 w-16 items-center rounded-full border px-1 transition", settings.maintenanceMode ? "border-rose-300 bg-rose-500/85 dark:border-rose-400/20 dark:bg-rose-500/60" : "border-emerald-300 bg-emerald-500/85 dark:border-emerald-400/20 dark:bg-emerald-500/60"), "aria-pressed": settings.maintenanceMode, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("h-6 w-6 rounded-full bg-white shadow-md transition-transform", settings.maintenanceMode ? "translate-x-8" : "translate-x-0") }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: handleSave, className: "h-11 rounded-xl px-8", children: "Save Settings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: "These controls still use demo persistence until the backend save flow is connected." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "rounded-[28px] border border-rose-200/80 bg-rose-50/92 p-6 shadow-[0_20px_55px_-30px_rgba(190,24,93,0.28)] dark:border-rose-400/20 dark:bg-rose-500/10 dark:shadow-[0_24px_60px_-30px_rgba(190,24,93,0.32)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-500/12 text-rose-700 dark:bg-rose-500/18 dark:text-rose-200", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 20 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-rose-900 dark:text-rose-100", children: "Danger Zone" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-rose-700/85 dark:text-rose-100/80", children: "Leave these actions loud and obvious so they do not disappear into the dark theme." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "rounded-2xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-700", children: "Clear All Cache" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "rounded-2xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-700", children: "Reset Analytics" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  SettingsPage as component
};
