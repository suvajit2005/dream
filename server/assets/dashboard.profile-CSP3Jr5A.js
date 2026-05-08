import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { c as createLucideIcon, a as useAuth, u as useNavigate, $ as User, o as Mail, m as Phone, B as Button, t as toast, s as supabase } from "./router-yDlmwWVK.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { I as Input } from "./input-CxeWrBUX.js";
import { L as Label } from "./label-vLnIV8_B.js";
import { T as Textarea } from "./textarea-Cp233vTm.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Dy2Vlw4t.js";
import { u as updateCurrentUserPassword } from "./auth-BNN3h074.js";
import { L as LoaderCircle } from "./loader-circle-CjxBbDNg.js";
import { S as Save } from "./save-BvpZL-6F.js";
import { S as ShieldCheck } from "./shield-check-CTrAbTNj.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
];
const KeyRound = createLucideIcon("key-round", __iconNode);
function sanitizePhone(phone) {
  return phone.replace(/\D/g, "").slice(0, 10);
}
function isValidPhone(phone) {
  return sanitizePhone(phone).length === 10;
}
function ProfilePage() {
  const {
    user,
    profile,
    loading: authLoading,
    refreshProfile
  } = useAuth();
  const navigate = useNavigate();
  const [saving, setSaving] = reactExports.useState(false);
  const [passwordSaving, setPasswordSaving] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    display_name: "",
    phone: "",
    whatsapp: "",
    city: "",
    bio: "",
    role: "buyer"
  });
  const [passwordForm, setPasswordForm] = reactExports.useState({
    nextPassword: "",
    confirmPassword: ""
  });
  reactExports.useEffect(() => {
    if (!authLoading && !user) navigate({
      to: "/auth"
    });
  }, [user, authLoading, navigate]);
  reactExports.useEffect(() => {
    if (profile) {
      setForm({
        display_name: profile.display_name ?? "",
        phone: sanitizePhone(profile.phone ?? ""),
        whatsapp: sanitizePhone(profile.whatsapp ?? ""),
        city: profile.city ?? "",
        bio: profile.bio ?? "",
        role: profile.role
      });
    }
  }, [profile]);
  const save = async (e) => {
    e.preventDefault();
    if (!user) return;
    const displayName = form.display_name.trim();
    const phone = sanitizePhone(form.phone);
    const whatsapp = sanitizePhone(form.whatsapp);
    if (!displayName) {
      toast.error("Please enter your full name.");
      return;
    }
    if (!isValidPhone(phone)) {
      toast.error("Please enter a valid mobile number.");
      return;
    }
    if (whatsapp && !isValidPhone(whatsapp)) {
      toast.error("Please enter a valid WhatsApp number.");
      return;
    }
    setSaving(true);
    const {
      error
    } = await supabase.from("profiles").update({
      display_name: displayName,
      phone,
      whatsapp: whatsapp || null,
      city: form.city.trim() || null,
      bio: form.bio.trim() || null,
      role: form.role,
      onboarded: true
    }).eq("id", user.id);
    setSaving(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    setForm((currentForm) => ({
      ...currentForm,
      display_name: displayName,
      phone,
      whatsapp
    }));
    await refreshProfile();
    toast.success("Profile updated");
  };
  const updatePassword = async (e) => {
    e.preventDefault();
    if (passwordForm.nextPassword.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    if (passwordForm.nextPassword !== passwordForm.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    setPasswordSaving(true);
    const {
      error
    } = await updateCurrentUserPassword({
      password: passwordForm.nextPassword
    });
    setPasswordSaving(false);
    if (error) {
      toast.error(error.message || "Failed to update password.");
      return;
    }
    setPasswordForm({
      nextPassword: "",
      confirmPassword: ""
    });
    toast.success("Password updated");
  };
  if (authLoading || !user) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-20 text-center md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mx-auto h-8 w-8 animate-spin text-primary" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-10 md:px-6 md:py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-6 w-6" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-extrabold md:text-3xl", children: "Profile" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Your name and mobile number stay in sync with your account profile." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "p-6 md:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5 sm:flex-row sm:items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground", children: (profile?.display_name || user.email || "?").charAt(0).toUpperCase() }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold", children: profile?.display_name || "Your profile" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 break-all", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-4 w-4 text-primary" }),
              profile?.email ?? user.email
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-4 w-4 text-primary" }),
              profile?.phone || "Mobile not added"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "capitalize", children: profile?.role ?? "buyer" })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "p-6 md:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: save, className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "email", value: user.email ?? "", disabled: true, className: "mt-1.5 bg-muted" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-xs text-muted-foreground", children: "Email is locked to your login and cannot be changed here." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "dn", children: "Full name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "dn", value: form.display_name, onChange: (e) => setForm({
            ...form,
            display_name: e.target.value
          }), className: "mt-1.5", maxLength: 80, autoComplete: "name", required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ph", children: "Mobile number" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "ph", type: "tel", value: form.phone, onChange: (e) => setForm({
              ...form,
              phone: sanitizePhone(e.target.value)
            }), className: "mt-1.5", maxLength: 10, autoComplete: "tel", inputMode: "numeric", pattern: "[0-9]{10}", placeholder: "10-digit mobile number", required: true })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "wa", children: "WhatsApp" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "wa", type: "tel", value: form.whatsapp, onChange: (e) => setForm({
              ...form,
              whatsapp: sanitizePhone(e.target.value)
            }), className: "mt-1.5", maxLength: 10, inputMode: "numeric", pattern: "[0-9]{10}", placeholder: "10-digit WhatsApp number" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "city", children: "City" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "city", value: form.city, onChange: (e) => setForm({
              ...form,
              city: e.target.value
            }), className: "mt-1.5" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "I am a..." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.role, onValueChange: (v) => setForm({
              ...form,
              role: v
            }), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "buyer", children: "Buyer / Tenant" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "seller", children: "Seller / Landlord" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "broker", children: "Broker / Agent" }),
                form.role === "admin" && /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "admin", children: "Administrator" })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bio", children: "Bio" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { id: "bio", value: form.bio, onChange: (e) => setForm({
            ...form,
            bio: e.target.value
          }), className: "mt-1.5", rows: 3, maxLength: 500 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end gap-3 border-t border-border pt-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", disabled: saving, children: saving ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
          " Saving..."
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-4 w-4" }),
          " Save changes"
        ] }) }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 md:p-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-lg bg-orange/10 text-orange", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold", children: "Account security" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "You can update your password here any time. Your email stays unchanged." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: updatePassword, className: "mt-6 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "np", children: "New password" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "np", type: "password", value: passwordForm.nextPassword, onChange: (e) => setPasswordForm({
                ...passwordForm,
                nextPassword: e.target.value
              }), className: "mt-1.5", minLength: 8, autoComplete: "new-password", required: true })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cp", children: "Confirm new password" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "cp", type: "password", value: passwordForm.confirmPassword, onChange: (e) => setPasswordForm({
                ...passwordForm,
                confirmPassword: e.target.value
              }), className: "mt-1.5", minLength: 8, autoComplete: "new-password", required: true })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end border-t border-border pt-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", disabled: passwordSaving, children: passwordSaving ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
            " Updating..."
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "h-4 w-4" }),
            " Update password"
          ] }) }) })
        ] })
      ] })
    ] })
  ] }) });
}
export {
  ProfilePage as component
};
