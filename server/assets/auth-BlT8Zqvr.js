import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { c as createLucideIcon, a as useAuth, v as Route, B as Button, L as Link, t as toast } from "./router-yDlmwWVK.js";
import { A as Alert, b as AlertDescription } from "./alert-tMfH7ZhE.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { I as Input } from "./input-CxeWrBUX.js";
import { L as Label } from "./label-vLnIV8_B.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-B-HBi8lv.js";
import { s as signInWithEmail, a as signUpWithEmail, b as signInWithOAuth } from "./auth-BNN3h074.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$1 = [
  ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
];
const LogIn = createLucideIcon("log-in", __iconNode$1);
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserPlus = createLucideIcon("user-plus", __iconNode);
function normalizeRedirect(redirect) {
  return redirect?.startsWith("/") ? redirect : "/dashboard";
}
function normalizePhone(phone) {
  return phone.replace(/[^\d+\-\s()]/g, "").trim();
}
function isValidPhone(phone) {
  const digitCount = phone.replace(/\D/g, "").length;
  return digitCount >= 10 && digitCount <= 15;
}
function AuthPage() {
  const {
    user
  } = useAuth();
  const search = Route.useSearch();
  const [tab, setTab] = reactExports.useState("login");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [name, setName] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const [submittedAuth, setSubmittedAuth] = reactExports.useState(false);
  const [successBurst, setSuccessBurst] = reactExports.useState(false);
  const [formMessage, setFormMessage] = reactExports.useState(null);
  const redirectTo = normalizeRedirect(search.redirect);
  const getAuthErrorMessage = (message) => {
    if (!message) return "Something went wrong. Please try again.";
    const normalized = message.toLowerCase();
    if (normalized.includes("rate limit") || normalized.includes("too many requests")) {
      return "Too many attempts. Please wait a few minutes and try again.";
    }
    if (normalized.includes("invalid login credentials")) {
      return "Invalid email or password.";
    }
    if (normalized.includes("user already registered") || normalized.includes("already registered") || normalized.includes("already exists") || normalized.includes("email already")) {
      return "This email is already registered. Please log in instead.";
    }
    return message;
  };
  const showAuthMessage = (type, text) => {
    setFormMessage({
      type,
      text
    });
    if (type === "error") toast.error(text);
    else toast.success(text);
  };
  const showSuccessBurst = (message, afterBurst) => {
    showAuthMessage("success", message);
    setSuccessBurst(true);
    window.setTimeout(() => {
      setSuccessBurst(false);
      afterBurst?.();
    }, 1350);
  };
  reactExports.useEffect(() => {
    if (user && !submittedAuth) {
      window.location.assign(redirectTo);
    }
  }, [redirectTo, submittedAuth, user]);
  const onLogin = async (e) => {
    e.preventDefault();
    setFormMessage(null);
    setSubmittedAuth(true);
    setLoading(true);
    const {
      error
    } = await signInWithEmail({
      email,
      password
    });
    setLoading(false);
    if (error) {
      setSubmittedAuth(false);
      showAuthMessage("error", getAuthErrorMessage(error.message));
    } else {
      showSuccessBurst("Welcome back!", () => window.location.assign(redirectTo));
    }
  };
  const onSignup = async (e) => {
    e.preventDefault();
    setFormMessage(null);
    setSubmittedAuth(true);
    const trimmedName = name.trim();
    const normalizedPhone = normalizePhone(phone);
    if (!trimmedName) {
      setSubmittedAuth(false);
      showAuthMessage("error", "Please enter your full name.");
      return;
    }
    if (!isValidPhone(normalizedPhone)) {
      setSubmittedAuth(false);
      showAuthMessage("error", "Please enter a valid mobile number.");
      return;
    }
    setLoading(true);
    const {
      data,
      error
    } = await signUpWithEmail({
      email: email.trim(),
      password,
      displayName: trimmedName,
      phone: normalizedPhone
    });
    setLoading(false);
    const identities = data.user?.identities;
    const isExistingUser = Array.isArray(identities) && identities.length === 0;
    if (error) {
      setSubmittedAuth(false);
      showAuthMessage("error", getAuthErrorMessage(error.message));
    } else if (isExistingUser) {
      setSubmittedAuth(false);
      showAuthMessage("error", "This email is already registered. Please log in instead.");
      setTab("login");
      setPassword("");
    } else {
      showSuccessBurst("Account created successfully. Please log in to continue.", () => {
        setSubmittedAuth(false);
        setTab("login");
        setName("");
        setPhone("");
        setPassword("");
      });
    }
  };
  const onGoogle = async () => {
    setFormMessage(null);
    const {
      error
    } = await signInWithOAuth("google", redirectTo);
    if (error) showAuthMessage("error", getAuthErrorMessage(error.message) || "Google sign-in failed");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto flex min-h-[70vh] items-center justify-center px-4 py-12 md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "auth-neon-card relative isolate w-full max-w-md overflow-hidden p-6 md:p-8", children: [
    successBurst ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-success-ribbon", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", {})
    ] }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold", children: "Welcome to Purulia Properties" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Login or create your free account" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { value: tab, onValueChange: (v) => setTab(v), className: "mt-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "grid w-full grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "login", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-4 w-4" }),
          " Login"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "signup", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-4 w-4" }),
          " Sign up"
        ] })
      ] }),
      formMessage ? /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { variant: formMessage.type === "error" ? "destructive" : "default", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDescription, { children: formMessage.text }) }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "login", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: onLogin, className: "mt-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "le", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "le", type: "email", autoComplete: "email", value: email, onChange: (e) => setEmail(e.target.value), required: true, className: "mt-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "lp", children: "Password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "lp", type: "password", autoComplete: "current-password", value: password, onChange: (e) => setPassword(e.target.value), required: true, className: "mt-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", disabled: loading, className: "w-full", children: "Login" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "signup", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: onSignup, className: "mt-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sn", children: "Full name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "sn", value: name, onChange: (e) => setName(e.target.value), required: true, className: "mt-1", autoComplete: "name", maxLength: 80 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sph", children: "Mobile number" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "sph", type: "tel", autoComplete: "tel", value: phone, onChange: (e) => setPhone(e.target.value), required: true, className: "mt-1", maxLength: 20, placeholder: "Enter your mobile number" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "se", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "se", type: "email", autoComplete: "email", value: email, onChange: (e) => setEmail(e.target.value), required: true, className: "mt-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sp", children: "Password (min 8 chars)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "sp", type: "password", autoComplete: "new-password", value: password, onChange: (e) => setPassword(e.target.value), required: true, minLength: 8, className: "mt-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", disabled: loading, className: "w-full bg-orange text-orange-foreground hover:bg-orange/90", children: "Create account" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "my-5 flex items-center gap-3 text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" }),
      "OR",
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "outline", className: "w-full", onClick: onGoogle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "h-4 w-4", viewBox: "0 0 24 24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#4285F4", d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#34A853", d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#FBBC05", d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#EA4335", d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" })
      ] }),
      "Continue with Google"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-center text-xs text-muted-foreground", children: [
      "By continuing you agree to our terms.",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-primary hover:underline", children: "Back to home" })
    ] })
  ] }) });
}
export {
  AuthPage as component
};
