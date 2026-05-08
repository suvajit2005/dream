import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { c as createLucideIcon, B as Button, m as Phone, n as BUSINESS, o as Mail, p as MessageCircle, w as whatsappLink, M as MapPin, q as objectType, r as stringType } from "./router-yDlmwWVK.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { I as Input } from "./input-CxeWrBUX.js";
import { T as Textarea } from "./textarea-Cp233vTm.js";
import { L as Label } from "./label-vLnIV8_B.js";
import { L as LoaderCircle } from "./loader-circle-CjxBbDNg.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode);
const formSchema = objectType({
  name: stringType().trim().min(1, "Name is required").max(100),
  phone: stringType().trim().min(1, "Phone is required").max(30),
  email: stringType().trim().email("Please enter a valid email").max(255),
  message: stringType().trim().min(1, "Message is required").max(2e3)
});
const mapEmbedUrl = `https://www.google.com/maps?q=${BUSINESS.mapCenter.lat},${BUSINESS.mapCenter.lng}&z=13&output=embed`;
function ContactPage() {
  const [form, setForm] = reactExports.useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [status, setStatus] = reactExports.useState("idle");
  const handleChange = (field) => (e) => {
    setForm((f) => ({
      ...f,
      [field]: e.target.value
    }));
    if (errors[field]) setErrors((errs) => ({
      ...errs,
      [field]: ""
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const parsed = formSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors = {};
      parsed.error.issues.forEach((i) => {
        if (i.path[0]) fieldErrors[String(i.path[0])] = i.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setStatus("loading");
    const text = `Hi! I'm ${parsed.data.name} (${parsed.data.phone}, ${parsed.data.email}).

${parsed.data.message}`;
    window.open(whatsappLink(text), "_blank");
    setStatus("success");
    setForm({
      name: "",
      phone: "",
      email: "",
      message: ""
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-16 md:px-6 md:py-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-accent", children: "Contact" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-4xl font-bold md:text-5xl lg:text-6xl", children: "Let's start a conversation" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-2xl text-lg text-primary-foreground/85", children: "Tell us what you're looking for, and we'll be in touch within hours." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto px-4 py-16 md:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-10 lg:grid-cols-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-7 md:p-9", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold", children: "Send us a message" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "All fields are required. We'll reply on WhatsApp." }),
          status === "success" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 rounded-lg border border-accent/30 bg-accent/10 p-6 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "mx-auto h-12 w-12 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display text-xl font-semibold", children: "Message ready!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "We've opened WhatsApp with your message — just hit send." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", className: "mt-5", onClick: () => setStatus("idle"), children: "Send another message" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "mt-6 space-y-5", noValidate: true, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-5 sm:grid-cols-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "name", children: "Full Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "name", value: form.name, onChange: handleChange("name"), className: "mt-1.5", maxLength: 100 }),
                errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-destructive", children: errors.name })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "phone", children: "Phone" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "phone", type: "tel", value: form.phone, onChange: handleChange("phone"), className: "mt-1.5", maxLength: 30 }),
                errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-destructive", children: errors.phone })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "Email" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "email", type: "email", value: form.email, onChange: handleChange("email"), className: "mt-1.5", maxLength: 255 }),
              errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-destructive", children: errors.email })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "message", children: "Message" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { id: "message", rows: 5, value: form.message, onChange: handleChange("message"), className: "mt-1.5", maxLength: 2e3, placeholder: "Tell us what kind of property you're looking for, your budget, timeline…" }),
              errors.message && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-destructive", children: errors.message })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", size: "lg", className: "w-full sm:w-auto", disabled: status === "loading", children: status === "loading" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
              " Opening…"
            ] }) : "Send via WhatsApp" })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 lg:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display text-lg font-semibold", children: "Phone" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `tel:${BUSINESS.phoneRaw}`, className: "mt-1 block text-sm text-muted-foreground hover:text-primary", children: BUSINESS.phone })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display text-lg font-semibold", children: "Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `mailto:${BUSINESS.email}`, className: "mt-1 block text-sm text-muted-foreground hover:text-primary", children: BUSINESS.email })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display text-lg font-semibold", children: "WhatsApp" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: whatsappLink(), target: "_blank", rel: "noreferrer", className: "mt-1 block text-sm text-muted-foreground hover:text-primary", children: "Chat with us instantly" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display text-lg font-semibold", children: "Office" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: BUSINESS.fullAddress })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 overflow-hidden rounded-2xl border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { src: mapEmbedUrl, width: "100%", height: "420", style: {
        border: 0
      }, allowFullScreen: true, loading: "lazy", referrerPolicy: "no-referrer-when-downgrade", title: "Office location" }) })
    ] })
  ] });
}
export {
  ContactPage as component
};
