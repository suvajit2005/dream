import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { u as useNavigate, a as useAuth, t as toast, b as Building2, C as Check, d as cn, B as Button, M as MapPin, e as ChevronRight, L as Link, s as supabase, f as uploadPropertyImages, g as createProperty, h as deletePropertyImagesByUrls } from "./router-yDlmwWVK.js";
import { A as Alert, a as AlertTitle, b as AlertDescription } from "./alert-tMfH7ZhE.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { I as Input } from "./input-CxeWrBUX.js";
import { L as Label } from "./label-vLnIV8_B.js";
import { T as Textarea } from "./textarea-Cp233vTm.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Dy2Vlw4t.js";
import { S as Sparkles, C as Checkbox, I as ImagePlus } from "./checkbox-B9icwIhH.js";
import { L as LoaderCircle } from "./loader-circle-CjxBbDNg.js";
import { T as TriangleAlert } from "./triangle-alert-DktFyKhH.js";
import { T as Trash2 } from "./trash-2-BGFszGmG.js";
import { C as ChevronLeft } from "./chevron-left-f62f2U9F.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const RES_AMENITIES = ["Parking", "Lift", "Power Backup", "Security", "Garden", "Water Supply", "Gym", "Swimming Pool", "Park", "CCTV"];
const COM_AMENITIES = ["Parking", "Lift", "Power Backup", "Security", "Conference Room", "Reception", "Pantry", "AC", "CCTV", "Internet"];
const RESIDENTIAL_SUBTYPES = [{
  value: "house",
  label: "House",
  hint: "Independent house"
}, {
  value: "apartment",
  label: "Apartment / Flat",
  hint: "Flat in a building"
}, {
  value: "plot",
  label: "Plot / Land",
  hint: "Residential land for building"
}, {
  value: "villa",
  label: "Villa",
  hint: "Premium independent home"
}, {
  value: "pg",
  label: "PG / Hostel",
  hint: "Shared living space"
}];
const COMMERCIAL_SUBTYPES = [{
  value: "office",
  label: "Office",
  hint: "Office or workspace"
}, {
  value: "shop",
  label: "Shop / Showroom",
  hint: "Retail or showroom"
}, {
  value: "warehouse",
  label: "Warehouse",
  hint: "Storage or godown"
}, {
  value: "industrial",
  label: "Industrial",
  hint: "Factory or industrial use"
}];
const LAND_AREA_UNITS = [{
  value: "sq_ft",
  label: "Square foot"
}, {
  value: "decimal",
  label: "Decimal"
}, {
  value: "katha",
  label: "Katha"
}, {
  value: "bigha",
  label: "Bigha"
}];
const ROAD_CONDITIONS = ["Concrete", "Blacktop", "Murram", "Kutcha", "Under construction"];
const AVAILABILITY_OPTIONS = ["Available", "Nearby", "Not available", "Unknown"];
const LOCALITY_TYPES = ["Hindu", "Muslim", "Mixed", "Other"];
const PLOT_TYPES = ["Residential plot", "Corner plot", "Roadside plot", "Gated plot", "Agricultural land"];
function isResidentialPlot(form) {
  return form.propertyType === "residential" && form.category === "plot";
}
function compactDetails(details) {
  return details.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`);
}
function getPlotAreaSqft(area, unit) {
  const value = Number(area);
  if (!Number.isFinite(value) || value <= 0) return null;
  if (unit === "decimal") return Math.round(value * 435.6);
  if (unit === "katha") return Math.round(value * 720);
  if (unit === "bigha") return Math.round(value * 14400);
  return Math.round(value);
}
function sanitizePhone(phone) {
  return phone.replace(/\D/g, "").slice(0, 10);
}
function isValidPhone(phone) {
  return sanitizePhone(phone).length === 10;
}
const STEPS = ["You", "Property", "Details", "Location", "Pricing", "Photos"];
function PostPropertyPage() {
  const navigate = useNavigate();
  const {
    user,
    loading: authLoading
  } = useAuth();
  const [step, setStep] = reactExports.useState(0);
  const [submitting, setSubmitting] = reactExports.useState(false);
  const [validationIssue, setValidationIssue] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState({
    ownerType: null,
    propertyType: null,
    listingType: null,
    title: "",
    description: "",
    category: "",
    bedrooms: "",
    bathrooms: "",
    furnishing: "",
    floorNumber: "",
    totalFloors: "",
    areaSqft: "",
    plotAreaSqft: "",
    plotAreaUnit: "sq_ft",
    frontRoadWidth: "",
    roadCondition: "",
    electricityAvailability: "",
    waterAvailability: "",
    communityLocality: "",
    nearestHospitalDistance: "",
    nearestSchoolDistance: "",
    marketDistance: "",
    plotType: "",
    amenities: [],
    city: "Purulia",
    locality: "",
    address: "",
    pincode: "",
    latitude: "",
    longitude: "",
    price: "",
    contactPhone: "",
    contactWhatsapp: "",
    images: []
  });
  reactExports.useEffect(() => {
    if (!authLoading && !user) {
      toast.error("Please log in to post a property");
      navigate({
        to: "/auth"
      });
    }
  }, [user, authLoading, navigate]);
  const set = (k, v) => {
    setValidationIssue(null);
    setForm((f) => ({
      ...f,
      [k]: v
    }));
  };
  const choosePropertyType = (propertyType) => {
    setValidationIssue(null);
    setForm((current) => ({
      ...current,
      propertyType,
      category: "",
      bedrooms: "",
      bathrooms: "",
      furnishing: "",
      floorNumber: "",
      totalFloors: "",
      areaSqft: "",
      plotAreaSqft: "",
      plotAreaUnit: "sq_ft",
      frontRoadWidth: "",
      roadCondition: "",
      electricityAvailability: "",
      waterAvailability: "",
      communityLocality: "",
      nearestHospitalDistance: "",
      nearestSchoolDistance: "",
      marketDistance: "",
      plotType: "",
      amenities: []
    }));
  };
  const chooseCategory = (category) => {
    setValidationIssue(null);
    setForm((current) => ({
      ...current,
      category,
      bedrooms: category === "plot" ? "" : current.bedrooms,
      bathrooms: category === "plot" ? "" : current.bathrooms,
      furnishing: category === "plot" ? "" : current.furnishing,
      floorNumber: category === "plot" ? "" : current.floorNumber,
      totalFloors: category === "plot" ? "" : current.totalFloors,
      areaSqft: category === "plot" ? "" : current.areaSqft,
      amenities: []
    }));
  };
  const detectLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition((pos) => {
      set("latitude", pos.coords.latitude.toFixed(6));
      set("longitude", pos.coords.longitude.toFixed(6));
      toast.success("Location detected");
    }, () => toast.error("Could not detect location"));
  };
  const handleFiles = (files) => {
    const arr = Array.from(files).filter((f) => f.type.startsWith("image/")).slice(0, 10 - form.images.length);
    const next2 = arr.map((file) => ({
      file,
      url: URL.createObjectURL(file)
    }));
    set("images", [...form.images, ...next2]);
  };
  const removeImage = (idx) => {
    URL.revokeObjectURL(form.images[idx].url);
    set("images", form.images.filter((_, i) => i !== idx));
  };
  const showValidationIssue = (issue) => {
    setValidationIssue(issue);
    if (!issue.fieldId) return;
    requestAnimationFrame(() => {
      const field = document.getElementById(issue.fieldId);
      field?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLButtonElement) {
        field.focus({
          preventScroll: true
        });
      }
    });
  };
  const hasFieldError = (fieldId) => validationIssue?.fieldId === fieldId;
  const errorInputClass = (fieldId) => hasFieldError(fieldId) ? "border-destructive ring-1 ring-destructive/40" : "";
  const validateStep = () => {
    if (step === 0 && !form.ownerType) return {
      message: "Please choose owner type."
    };
    if (step === 1) {
      if (!form.propertyType) return {
        message: "Choose residential or commercial."
      };
      if (!form.category) return {
        message: "Choose the exact property type."
      };
      if (!form.listingType) return {
        message: "Choose sale or rent."
      };
    }
    if (step === 2) {
      if (!form.title.trim()) return {
        message: "Listing title is required.",
        fieldId: "title"
      };
      if (form.title.trim().length < 10) return {
        message: "Listing title must be at least 10 characters.",
        fieldId: "title"
      };
      if (!form.description.trim() || form.description.trim().length < 30) return {
        message: "Description must be at least 30 characters.",
        fieldId: "desc"
      };
      if (isResidentialPlot(form)) {
        if (!form.plotAreaSqft || Number(form.plotAreaSqft) <= 0) return {
          message: "Total land area is required.",
          fieldId: "plot-area"
        };
        if (!form.plotAreaUnit) return {
          message: "Choose land area unit."
        };
        if (!form.plotType) return {
          message: "Choose plot type."
        };
        if (!form.frontRoadWidth || Number(form.frontRoadWidth) <= 0) return {
          message: "Front road width is required.",
          fieldId: "road-width"
        };
        if (!form.roadCondition) return {
          message: "Choose front road condition."
        };
        if (!form.electricityAvailability) return {
          message: "Choose electricity availability."
        };
        if (!form.waterAvailability) return {
          message: "Choose water availability."
        };
        if (!form.communityLocality) return {
          message: "Choose locality type."
        };
        if (!form.nearestSchoolDistance) return {
          message: "Nearest school distance is required.",
          fieldId: "school-distance"
        };
        if (!form.nearestHospitalDistance) return {
          message: "Nearest hospital distance is required.",
          fieldId: "hospital-distance"
        };
        if (!form.marketDistance) return {
          message: "Market distance is required.",
          fieldId: "market-distance"
        };
        return null;
      }
      if (!form.areaSqft || Number(form.areaSqft) <= 0) return {
        message: "Built-up area is required.",
        fieldId: "area"
      };
      if (form.propertyType === "residential" && (!form.bedrooms || !form.bathrooms)) return {
        message: "Bedrooms and bathrooms are required.",
        fieldId: !form.bedrooms ? "beds" : "baths"
      };
    }
    if (step === 3 && !form.locality.trim()) return {
      message: "Locality or area is required.",
      fieldId: "loc"
    };
    if (step === 4) {
      if (!form.price || Number(form.price) <= 0) return {
        message: "Price is required.",
        fieldId: "price"
      };
      if (!isValidPhone(form.contactPhone)) return {
        message: "Enter a valid contact phone number.",
        fieldId: "cphone"
      };
      if (form.contactWhatsapp && !isValidPhone(form.contactWhatsapp)) return {
        message: "Enter a valid WhatsApp number.",
        fieldId: "cwa"
      };
    }
    if (step === 5 && form.images.length === 0) return {
      message: "Please add at least one property photo."
    };
    return null;
  };
  const next = () => {
    const err = validateStep();
    if (err) {
      showValidationIssue(err);
      return;
    }
    setValidationIssue(null);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));
  const submit = async () => {
    console.log("🚀 SUBMIT BUTTON CLICKED!");
    console.log("Current step:", step);
    console.log("Total steps:", STEPS.length);
    console.log("Is final step?", step === STEPS.length - 1);
    console.log("Form data:", form);
    console.log("Submitting state:", submitting);
    if (step !== STEPS.length - 1) {
      console.log("❌ Not on final step, cannot submit");
      showValidationIssue({
        message: "Please complete all steps before submitting."
      });
      return;
    }
    const err = validateStep();
    console.log("Validation error:", err);
    if (err) {
      console.log("❌ Validation failed:", err);
      showValidationIssue(err);
      return;
    }
    console.log("✅ Validation passed, proceeding with submission...");
    if (!user) {
      console.error("No user found - user is null");
      toast.error("You must be logged in to post a property");
      return;
    }
    console.log("User object:", user);
    console.log("User ID:", user.id);
    try {
      const {
        data: {
          session
        },
        error: sessionError
      } = await supabase.auth.getSession();
      if (sessionError) {
        console.error("Session error:", sessionError);
        toast.error("Your session has expired. Please log in again.");
        return;
      }
      if (!session) {
        console.error("No active session");
        toast.error("You must be logged in to post a property");
        return;
      }
      console.log("Session is valid:", session.user.id);
    } catch (sessionCheckError) {
      console.error("Session check failed:", sessionCheckError);
      toast.error("Authentication check failed. Please try again.");
      return;
    }
    setSubmitting(true);
    let uploadedImageUrls = [];
    try {
      console.log("Starting property submission...");
      console.log("Form data:", form);
      console.log("Uploading images...");
      const {
        urls: imageUrls,
        error: uploadError
      } = await uploadPropertyImages(
        crypto.randomUUID(),
        // temporary ID for organizing uploads
        form.images.map((image) => image.file)
      );
      if (uploadError || imageUrls.length === 0) {
        console.error("Image upload failed:", uploadError);
        throw new Error("Image upload failed. Please try again.");
      }
      console.log("Images uploaded successfully:", imageUrls);
      uploadedImageUrls = imageUrls;
      const isPlotListing = isResidentialPlot(form);
      const plotDetails = isPlotListing ? compactDetails([["Plot area", `${form.plotAreaSqft} ${form.plotAreaUnit.replace("_", " ")}`], ["Plot type", form.plotType], ["Front road width", `${form.frontRoadWidth} ft`], ["Front road condition", form.roadCondition], ["Electricity", form.electricityAvailability], ["Water", form.waterAvailability], ["Locality type", form.communityLocality], ["Nearest school", form.nearestSchoolDistance], ["Nearest hospital", form.nearestHospitalDistance], ["Nearest market", form.marketDistance]]) : [];
      const plotAreaSqft = isPlotListing ? getPlotAreaSqft(form.plotAreaSqft, form.plotAreaUnit) : null;
      const description = isPlotListing ? `${form.description.trim()}

Land details:
${plotDetails.join("\n")}` : form.description.trim();
      const contactPhone = sanitizePhone(form.contactPhone);
      const contactWhatsapp = sanitizePhone(form.contactWhatsapp);
      const propertyPayload = {
        owner_id: user.id,
        owner_type: form.ownerType,
        property_type: form.propertyType,
        listing_type: form.listingType,
        title: form.title.trim(),
        description,
        category: form.category || null,
        price: Number(form.price),
        city: form.city.trim() || "Purulia",
        state: "West Bengal",
        locality: form.locality.trim() || null,
        address: form.address.trim() || null,
        pincode: form.pincode.trim() || null,
        latitude: form.latitude ? Number(form.latitude) : null,
        longitude: form.longitude ? Number(form.longitude) : null,
        bedrooms: isPlotListing ? null : form.bedrooms ? Number(form.bedrooms) : null,
        bathrooms: isPlotListing ? null : form.bathrooms ? Number(form.bathrooms) : null,
        area_sqft: isPlotListing ? plotAreaSqft : form.areaSqft ? Number(form.areaSqft) : null,
        furnishing: isPlotListing ? null : form.furnishing || null,
        floor_number: isPlotListing ? null : form.floorNumber ? Number(form.floorNumber) : null,
        total_floors: isPlotListing ? null : form.totalFloors ? Number(form.totalFloors) : null,
        amenities: isPlotListing ? plotDetails : form.amenities,
        images: imageUrls,
        contact_phone: contactPhone,
        contact_whatsapp: contactWhatsapp || contactPhone,
        status: "pending",
        is_verified: false
      };
      console.log("Property payload:", propertyPayload);
      const {
        data,
        error
      } = await createProperty(propertyPayload);
      if (error) {
        console.error("Property creation error:", error);
        throw error;
      }
      if (!data) {
        console.error("No data returned from property creation");
        throw new Error("Property creation failed - no data returned");
      }
      console.log("Property created successfully:", data);
      toast.success("Property submitted for admin approval");
      navigate({
        to: "/dashboard"
      });
    } catch (e) {
      if (uploadedImageUrls.length > 0) {
        const cleanupResult = await deletePropertyImagesByUrls(uploadedImageUrls);
        if (cleanupResult.error) {
          console.error("Failed to clean up uploaded property images after submit failure:", cleanupResult.error);
        }
      }
      console.error("Submit error:", e);
      toast.error(e instanceof Error ? e.message : "Failed to post property");
    } finally {
      setSubmitting(false);
    }
  };
  if (authLoading || !user) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-20 text-center md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mx-auto h-8 w-8 animate-spin text-primary" }) });
  }
  const isPlotForm = isResidentialPlot(form);
  const amenityList = form.propertyType === "commercial" ? COM_AMENITIES : RES_AMENITIES;
  const subtypeOptions = form.propertyType === "commercial" ? COMMERCIAL_SUBTYPES : RESIDENTIAL_SUBTYPES;
  const areaForPricing = isPlotForm ? getPlotAreaSqft(form.plotAreaSqft, form.plotAreaUnit) : form.areaSqft ? Number(form.areaSqft) : null;
  const suggestedPrice = areaForPricing && form.listingType ? form.listingType === "sale" ? areaForPricing * 3500 : areaForPricing * 18 : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-8 md:px-6 md:py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl bg-orange/10 text-orange", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-6 w-6" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-extrabold md:text-3xl", children: "Post Your Property" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "It's free and takes just a few minutes." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6 hidden md:flex items-center gap-2", children: STEPS.map((label, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition", i < step ? "bg-success text-success-foreground" : i === step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"), children: i < step ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) : i + 1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("text-xs font-medium", i === step ? "text-foreground" : "text-muted-foreground"), children: label }),
      i < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("h-px flex-1", i < step ? "bg-success" : "bg-border") })
    ] }, label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 md:hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Step ",
          step + 1,
          " of ",
          STEPS.length
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: STEPS[step] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 h-1.5 overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-primary transition-all", style: {
        width: `${(step + 1) / STEPS.length * 100}%`
      } }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 md:p-8", children: [
      validationIssue && /* @__PURE__ */ jsxRuntimeExports.jsxs(Alert, { className: "mb-5 border-destructive/50 bg-destructive/10 text-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 text-destructive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertTitle, { children: "Please check this field" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDescription, { className: "text-foreground/90", children: validationIssue.message })
      ] }),
      step === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold", children: "Are you posting as…" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "This helps us tag your listing correctly." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 grid gap-3 sm:grid-cols-2", children: ["individual", "broker"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => set("ownerType", t), className: cn("rounded-xl border-2 p-5 text-left transition", form.ownerType === t ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-semibold capitalize", children: t === "individual" ? "Individual Owner" : "Broker / Agent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-muted-foreground", children: t === "individual" ? "I own this property" : "I'm representing the owner" })
        ] }, t)) })
      ] }),
      step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold", children: "What kind of property?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 grid gap-3 sm:grid-cols-2", children: ["residential", "commercial"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => choosePropertyType(t), className: cn("rounded-xl border-2 p-4 text-left transition", form.propertyType === t ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold capitalize", children: t }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 text-xs text-muted-foreground", children: t === "residential" ? "House, apartment, plot, villa" : "Office, shop, warehouse" })
          ] }, t)) })
        ] }),
        form.propertyType && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold", children: "Choose exact property type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 grid gap-3 sm:grid-cols-2", children: subtypeOptions.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => chooseCategory(option.value), className: cn("rounded-xl border-2 p-4 text-left transition", form.category === option.value ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold", children: option.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 text-xs text-muted-foreground", children: option.hint })
          ] }, option.value)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold", children: "Listing type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 grid gap-3 sm:grid-cols-2", children: ["sale", "rent"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => set("listingType", t), className: cn("rounded-xl border-2 p-4 text-left transition", form.listingType === t ? "border-orange bg-orange/5" : "border-border hover:border-orange/50"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display font-semibold capitalize", children: [
            "For ",
            t
          ] }) }, t)) })
        ] })
      ] }),
      step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold", children: "Property details" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "title", children: "Listing title *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "title", value: form.title, onChange: (e) => set("title", e.target.value), "aria-invalid": hasFieldError("title"), className: cn("mt-1.5", errorInputClass("title")), placeholder: form.propertyType === "commercial" ? "e.g. Prime shop on Saheed Khudiram Road" : "e.g. Spacious 3 BHK in Bhatbandh", maxLength: 120 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-muted-foreground", children: [
            form.title.length,
            "/120"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "desc", children: "Description *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { id: "desc", rows: 5, value: form.description, onChange: (e) => set("description", e.target.value), "aria-invalid": hasFieldError("desc"), className: cn("mt-1.5", errorInputClass("desc")), maxLength: 2e3, placeholder: "Tell buyers what makes this property special — neighbourhood, schools nearby, recent renovations…" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-muted-foreground", children: [
            form.description.length,
            "/2000"
          ] })
        ] }),
        isPlotForm ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 rounded-xl border border-border bg-secondary/25 p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: "Land / plot details" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "This form is only for land listings, so no BHK or room fields are shown." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "plot-area", children: "Total land area *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "plot-area", type: "number", min: 0, value: form.plotAreaSqft, onChange: (e) => set("plotAreaSqft", e.target.value), "aria-invalid": hasFieldError("plot-area"), className: cn("mt-1.5", errorInputClass("plot-area")) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Area unit *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.plotAreaUnit, onValueChange: (v) => set("plotAreaUnit", v), children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select unit" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: LAND_AREA_UNITS.map((unit) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: unit.value, children: unit.label }, unit.value)) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Plot type *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.plotType, onValueChange: (v) => set("plotType", v), children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select plot type" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: PLOT_TYPES.map((type) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: type, children: type }, type)) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "road-width", children: "Front road width (ft) *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "road-width", type: "number", min: 0, value: form.frontRoadWidth, onChange: (e) => set("frontRoadWidth", e.target.value), "aria-invalid": hasFieldError("road-width"), className: cn("mt-1.5", errorInputClass("road-width")) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Front road condition *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.roadCondition, onValueChange: (v) => set("roadCondition", v), children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select road condition" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ROAD_CONDITIONS.map((condition) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: condition, children: condition }, condition)) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Electricity availability *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.electricityAvailability, onValueChange: (v) => set("electricityAvailability", v), children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: AVAILABILITY_OPTIONS.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: option, children: option }, option)) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Water availability *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.waterAvailability, onValueChange: (v) => set("waterAvailability", v), children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: AVAILABILITY_OPTIONS.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: option, children: option }, option)) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Locality type *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.communityLocality, onValueChange: (v) => set("communityLocality", v), children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: LOCALITY_TYPES.map((type) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: type, children: type }, type)) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "school-distance", children: "Nearest school distance *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "school-distance", value: form.nearestSchoolDistance, onChange: (e) => set("nearestSchoolDistance", e.target.value), "aria-invalid": hasFieldError("school-distance"), className: cn("mt-1.5", errorInputClass("school-distance")), placeholder: "e.g. 1.2 km" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "hospital-distance", children: "Nearest hospital distance *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "hospital-distance", value: form.nearestHospitalDistance, onChange: (e) => set("nearestHospitalDistance", e.target.value), "aria-invalid": hasFieldError("hospital-distance"), className: cn("mt-1.5", errorInputClass("hospital-distance")), placeholder: "e.g. 3 km" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "market-distance", children: "Market distance *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "market-distance", value: form.marketDistance, onChange: (e) => set("marketDistance", e.target.value), "aria-invalid": hasFieldError("market-distance"), className: cn("mt-1.5", errorInputClass("market-distance")), placeholder: "e.g. 800 m" })
            ] })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
            form.propertyType === "residential" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "beds", children: "Bedrooms *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "beds", type: "number", min: 0, value: form.bedrooms, onChange: (e) => set("bedrooms", e.target.value), "aria-invalid": hasFieldError("beds"), className: cn("mt-1.5", errorInputClass("beds")) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "baths", children: "Bathrooms *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "baths", type: "number", min: 0, value: form.bathrooms, onChange: (e) => set("bathrooms", e.target.value), "aria-invalid": hasFieldError("baths"), className: cn("mt-1.5", errorInputClass("baths")) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "area", children: "Built-up area (sq ft) *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "area", type: "number", min: 0, value: form.areaSqft, onChange: (e) => set("areaSqft", e.target.value), "aria-invalid": hasFieldError("area"), className: cn("mt-1.5", errorInputClass("area")) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Furnishing" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.furnishing, onValueChange: (v) => set("furnishing", v), children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "furnished", children: "Furnished" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "semi-furnished", children: "Semi-Furnished" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "unfurnished", children: "Unfurnished" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "floor", children: "Floor number" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "floor", type: "number", min: 0, value: form.floorNumber, onChange: (e) => set("floorNumber", e.target.value), className: "mt-1.5" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "tfloor", children: "Total floors" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "tfloor", type: "number", min: 0, value: form.totalFloors, onChange: (e) => set("totalFloors", e.target.value), className: "mt-1.5" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "mb-2 block", children: "Amenities" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: amenityList.map((a) => {
              const on = form.amenities.includes(a);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => set("amenities", on ? form.amenities.filter((x) => x !== a) : [...form.amenities, a]), className: cn("flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition", on ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/50"), children: [
                on && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3" }),
                " ",
                a
              ] }, a);
            }) })
          ] })
        ] })
      ] }),
      step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold", children: "Where is the property?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "city", children: "City" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "city", value: form.city, onChange: (e) => set("city", e.target.value), className: "mt-1.5" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "loc", children: "Locality / Area *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "loc", value: form.locality, onChange: (e) => set("locality", e.target.value), "aria-invalid": hasFieldError("loc"), className: cn("mt-1.5", errorInputClass("loc")), placeholder: "e.g. Bhatbandh, Hatuara…" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "addr", children: "Full address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { id: "addr", rows: 2, value: form.address, onChange: (e) => set("address", e.target.value), className: "mt-1.5", placeholder: "Street, landmark, building name…" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pin", children: "Pincode" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "pin", value: form.pincode, onChange: (e) => set("pincode", e.target.value), className: "mt-1.5", maxLength: 6 })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "lat", children: "Latitude" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "lat", value: form.latitude, onChange: (e) => set("latitude", e.target.value), className: "mt-1.5" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "lng", children: "Longitude" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "lng", value: form.longitude, onChange: (e) => set("longitude", e.target.value), className: "mt-1.5" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "outline", size: "sm", onClick: detectLocation, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4" }),
          " Detect my location"
        ] })
      ] }),
      step === 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold", children: "Pricing & contact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "price", children: form.listingType === "rent" ? "Monthly rent (₹) *" : "Price (₹) *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "price", type: "number", min: 0, value: form.price, onChange: (e) => set("price", e.target.value), "aria-invalid": hasFieldError("price"), className: cn("mt-1.5", errorInputClass("price")) }),
          suggestedPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 flex items-center gap-1.5 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3.5 w-3.5 text-orange" }),
            "Suggested: ₹",
            suggestedPrice.toLocaleString("en-IN"),
            " ",
            form.listingType === "rent" ? "/month" : "",
            " (based on local averages)"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cphone", children: "Contact phone *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "cphone", type: "tel", value: form.contactPhone, onChange: (e) => set("contactPhone", sanitizePhone(e.target.value)), "aria-invalid": hasFieldError("cphone"), className: cn("mt-1.5", errorInputClass("cphone")), placeholder: "10-digit number", maxLength: 10, inputMode: "numeric", pattern: "[0-9]{10}" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cwa", children: "WhatsApp (optional)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "cwa", type: "tel", value: form.contactWhatsapp, onChange: (e) => set("contactWhatsapp", sanitizePhone(e.target.value)), "aria-invalid": hasFieldError("cwa"), className: cn("mt-1.5", errorInputClass("cwa")), placeholder: "If different from phone", maxLength: 10, inputMode: "numeric", pattern: "[0-9]{10}" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Checkbox, { checked: !!form.contactPhone && form.contactWhatsapp === form.contactPhone, onCheckedChange: (c) => set("contactWhatsapp", c ? form.contactPhone : "") }),
          "Use the same number for WhatsApp"
        ] })
      ] }),
      step === 5 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold", children: "Add photos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "High-quality photos get up to 5x more enquiries. Add up to 10 images." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { onDragOver: (e) => {
          e.preventDefault();
        }, onDrop: (e) => {
          e.preventDefault();
          if (e.dataTransfer.files) handleFiles(e.dataTransfer.files);
        }, className: "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-8 text-center transition hover:border-primary hover:bg-primary/5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { className: "mb-2 h-8 w-8 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "Drag and drop images here, or click to browse" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "JPG, PNG up to 10MB each" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*", multiple: true, className: "hidden", onChange: (e) => e.target.files && handleFiles(e.target.files) })
        ] }),
        form.images.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 sm:grid-cols-4", children: form.images.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative aspect-square overflow-hidden rounded-lg border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img.url, alt: `Upload ${i + 1}`, className: "h-full w-full object-cover" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => removeImage(i), type: "button", className: "absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-destructive text-destructive-foreground opacity-0 transition group-hover:opacity-100", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" }) }),
          i === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-1.5 left-1.5 rounded bg-primary px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground", children: "Cover" })
        ] }, img.url)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-secondary/50 p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm", children: "Preview" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: form.title || "Untitled" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: [form.locality, form.city].filter(Boolean).join(", ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 font-display font-bold text-orange", children: [
              "₹",
              Number(form.price || 0).toLocaleString("en-IN"),
              form.listingType === "rent" ? "/mo" : ""
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex items-center justify-between gap-3 border-t border-border pt-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", size: "sm", onClick: back, disabled: step === 0, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" }),
          " Back"
        ] }),
        step < STEPS.length - 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: next, children: [
          "Next ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => {
          console.log("Button clicked!");
          submit();
        }, disabled: submitting, className: "bg-orange text-orange-foreground hover:bg-orange/90", children: submitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
          " Posting…"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }),
          " Post Property"
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-center text-xs text-muted-foreground", children: [
      "By posting, you agree to our terms and confirm the information is accurate.",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "text-primary hover:underline", children: "Need help?" })
    ] })
  ] }) });
}
export {
  PostPropertyPage as component
};
