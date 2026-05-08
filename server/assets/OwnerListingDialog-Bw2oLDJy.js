import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { a1 as getPropertyByIdForAdmin, a2 as getPropertyByIdForOwner, t as toast, T as Dialog, V as DialogContent, W as DialogHeader, Y as DialogTitle, a3 as DialogDescription, M as MapPin, B as Button, L as Link, f as uploadPropertyImages, a4 as updatePropertyByIdForAdmin, a5 as updatePropertyByIdForOwner, h as deletePropertyImagesByUrls } from "./router-yDlmwWVK.js";
import { A as Alert, a as AlertTitle, b as AlertDescription } from "./alert-tMfH7ZhE.js";
import { B as Badge, b as BadgeCheck, f as formatPrice } from "./PropertyCard-B1VEIoRY.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { S as Sparkles, C as Checkbox, I as ImagePlus } from "./checkbox-B9icwIhH.js";
import { I as Input } from "./input-CxeWrBUX.js";
import { L as Label } from "./label-vLnIV8_B.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Dy2Vlw4t.js";
import { T as Textarea } from "./textarea-Cp233vTm.js";
import { L as LoaderCircle } from "./loader-circle-CjxBbDNg.js";
import { E as Eye } from "./eye-BMNaZttp.js";
import { T as Trash2 } from "./trash-2-BGFszGmG.js";
import { T as TriangleAlert } from "./triangle-alert-DktFyKhH.js";
import { S as Save } from "./save-BvpZL-6F.js";
const RES_AMENITIES = [
  "Parking",
  "Lift",
  "Power Backup",
  "Security",
  "Garden",
  "Water Supply",
  "Gym",
  "Swimming Pool",
  "Park",
  "CCTV"
];
const COM_AMENITIES = [
  "Parking",
  "Lift",
  "Power Backup",
  "Security",
  "Conference Room",
  "Reception",
  "Pantry",
  "AC",
  "CCTV",
  "Internet"
];
const RES_CATEGORIES = [
  { value: "apartment", label: "Apartment / Flat" },
  { value: "house", label: "House" },
  { value: "villa", label: "Villa" },
  { value: "plot", label: "Plot / Land" },
  { value: "pg", label: "PG / Hostel" }
];
const COM_CATEGORIES = [
  { value: "office", label: "Office" },
  { value: "shop", label: "Shop / Showroom" },
  { value: "warehouse", label: "Warehouse" },
  { value: "industrial", label: "Industrial" }
];
const STATUS_OPTIONS = ["active", "inactive", "sold", "rented", "pending"];
const EMPTY_SELECT = "__none__";
const MAX_IMAGES = 10;
function emptyForm() {
  return {
    ownerType: "individual",
    propertyType: "residential",
    listingType: "sale",
    title: "",
    description: "",
    category: "",
    price: "",
    city: "Purulia",
    locality: "",
    address: "",
    pincode: "",
    latitude: "",
    longitude: "",
    bedrooms: "",
    bathrooms: "",
    areaSqft: "",
    furnishing: "",
    floorNumber: "",
    totalFloors: "",
    amenities: [],
    contactPhone: "",
    contactWhatsapp: "",
    status: "active",
    isVerified: false,
    isFeatured: false,
    existingImages: []
  };
}
function toInputValue(value) {
  return value == null ? "" : String(value);
}
function buildForm(property) {
  return {
    ownerType: property.owner_type,
    propertyType: property.property_type,
    listingType: property.listing_type,
    title: property.title,
    description: property.description,
    category: property.category ?? "",
    price: String(property.price),
    city: property.city,
    locality: property.locality ?? "",
    address: property.address ?? "",
    pincode: property.pincode ?? "",
    latitude: toInputValue(property.latitude),
    longitude: toInputValue(property.longitude),
    bedrooms: toInputValue(property.bedrooms),
    bathrooms: toInputValue(property.bathrooms),
    areaSqft: toInputValue(property.area_sqft),
    furnishing: property.furnishing ?? "",
    floorNumber: toInputValue(property.floor_number),
    totalFloors: toInputValue(property.total_floors),
    amenities: property.amenities ?? [],
    contactPhone: property.contact_phone ?? "",
    contactWhatsapp: property.contact_whatsapp ?? "",
    status: property.status,
    isVerified: property.is_verified,
    isFeatured: property.is_featured,
    existingImages: property.images ?? []
  };
}
function toNullableNumber(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}
function toNullableString(value) {
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}
function isPlotListing(form) {
  return form.propertyType === "residential" && form.category === "plot";
}
function OwnerListingDialog({
  listingId,
  open,
  ownerId,
  mode = "owner",
  onOpenChange,
  onSaved
}) {
  const isAdminMode = mode === "admin";
  const [property, setProperty] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyForm);
  const [pendingImages, setPendingImages] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(false);
  const [saving, setSaving] = reactExports.useState(false);
  const [validationIssue, setValidationIssue] = reactExports.useState(null);
  const amenityOptions = reactExports.useMemo(
    () => form.propertyType === "commercial" ? COM_AMENITIES : RES_AMENITIES,
    [form.propertyType]
  );
  const categoryOptions = reactExports.useMemo(
    () => form.propertyType === "commercial" ? COM_CATEGORIES : RES_CATEGORIES,
    [form.propertyType]
  );
  const clearPendingImages = () => {
    setPendingImages((current) => {
      current.forEach((image) => URL.revokeObjectURL(image.url));
      return [];
    });
  };
  reactExports.useEffect(() => {
    if (!open || !listingId) {
      setProperty(null);
      setForm(emptyForm());
      setValidationIssue(null);
      clearPendingImages();
      return;
    }
    if (!isAdminMode && !ownerId) {
      setProperty(null);
      setForm(emptyForm());
      setValidationIssue(null);
      return;
    }
    setLoading(true);
    const fetchProperty = isAdminMode ? getPropertyByIdForAdmin(listingId) : getPropertyByIdForOwner(listingId, ownerId);
    fetchProperty.then(({ data, error }) => {
      if (error || !data) {
        console.error("Failed to fetch owner listing:", error);
        toast.error("Could not load this listing");
        setProperty(null);
        setForm(emptyForm());
        return;
      }
      setProperty(data);
      setForm(buildForm(data));
    }).catch((error) => {
      console.error("Failed to fetch listing:", error);
      toast.error("Could not load this listing");
      setProperty(null);
      setForm(emptyForm());
    }).finally(() => setLoading(false));
  }, [isAdminMode, listingId, open, ownerId]);
  reactExports.useEffect(() => {
    return () => {
      pendingImages.forEach((image) => URL.revokeObjectURL(image.url));
    };
  }, [pendingImages]);
  const setField = (key, value) => {
    setValidationIssue(null);
    setForm((current) => ({ ...current, [key]: value }));
  };
  const setDigitsOnlyField = (key, value, label) => {
    const digitsOnly = value.replace(/\D/g, "");
    if (digitsOnly !== value) {
      toast.error(`${label} must contain digits only`, {
        id: `${key}-digits-only`
      });
    }
    setField(key, digitsOnly);
  };
  const toggleAmenity = (amenity) => {
    setValidationIssue(null);
    setForm((current) => ({
      ...current,
      amenities: current.amenities.includes(amenity) ? current.amenities.filter((item) => item !== amenity) : [...current.amenities, amenity]
    }));
  };
  const addImages = (files) => {
    const availableSlots = MAX_IMAGES - form.existingImages.length - pendingImages.length;
    if (availableSlots <= 0) {
      toast.error(`You can upload up to ${MAX_IMAGES} images`);
      return;
    }
    const nextImages = Array.from(files).filter((file) => file.type.startsWith("image/")).slice(0, availableSlots).map((file) => ({
      file,
      url: URL.createObjectURL(file)
    }));
    if (nextImages.length === 0) {
      toast.error("Please choose image files");
      return;
    }
    setValidationIssue(null);
    setPendingImages((current) => [...current, ...nextImages]);
  };
  const removePendingImage = (index) => {
    setValidationIssue(null);
    setPendingImages((current) => {
      const next = [...current];
      const [removed] = next.splice(index, 1);
      if (removed) {
        URL.revokeObjectURL(removed.url);
      }
      return next;
    });
  };
  const validate = () => {
    if (!form.title.trim()) {
      return { message: "Title is required", fieldId: "listing-title" };
    }
    if (!form.description.trim()) {
      return { message: "Description is required", fieldId: "listing-description" };
    }
    if (!form.locality.trim()) {
      return { message: "Locality is required", fieldId: "listing-locality" };
    }
    if (!form.price.trim() || Number(form.price) <= 0) {
      return { message: "Enter a valid price", fieldId: "listing-price" };
    }
    if (!form.contactPhone.trim() || form.contactPhone.trim().length < 10) {
      return { message: "Enter a valid contact phone", fieldId: "listing-phone" };
    }
    if (form.propertyType === "residential" && !isPlotListing(form)) {
      if (!form.bedrooms.trim()) {
        return {
          message: "Bedrooms are required for residential properties",
          fieldId: "listing-beds"
        };
      }
      if (!form.bathrooms.trim()) {
        return {
          message: "Bathrooms are required for residential properties",
          fieldId: "listing-baths"
        };
      }
    }
    if (form.existingImages.length + pendingImages.length === 0) {
      return { message: "Add at least one property image" };
    }
    return null;
  };
  const saveChanges = async (options) => {
    if (!property || !listingId) {
      return;
    }
    const validationError = validate();
    if (validationError) {
      setValidationIssue(validationError);
      toast.error(validationError.message, {
        id: "listing-validation-error"
      });
      if (validationError.fieldId) {
        requestAnimationFrame(() => {
          const target = document.getElementById(validationError.fieldId);
          target?.scrollIntoView({ behavior: "smooth", block: "center" });
          target?.focus({ preventScroll: true });
        });
      }
      return;
    }
    setValidationIssue(null);
    setSaving(true);
    let uploadedImageUrls = [];
    try {
      const originalForm = buildForm(property);
      const removedImages = property.images.filter((image) => !form.existingImages.includes(image));
      const hasContentChanges = JSON.stringify(originalForm) !== JSON.stringify(form) || pendingImages.length > 0 || removedImages.length > 0;
      const shouldReturnToReview = !isAdminMode && property.status === "active" && property.is_verified && hasContentChanges;
      const nextStatus = options?.approve ? "active" : isAdminMode ? form.status : shouldReturnToReview ? "pending" : property.status;
      const nextVerified = options?.approve ? true : isAdminMode ? form.isVerified : shouldReturnToReview ? false : property.is_verified;
      const nextFeatured = isAdminMode ? form.isFeatured : property.is_featured;
      if (pendingImages.length > 0) {
        const { urls, error: error2 } = await uploadPropertyImages(
          property.id,
          pendingImages.map((image) => image.file)
        );
        if (error2) {
          throw error2;
        }
        uploadedImageUrls = urls;
      }
      const nextImages = [...form.existingImages, ...uploadedImageUrls];
      const isPlot = isPlotListing(form);
      const payload = {
        owner_type: form.ownerType,
        property_type: form.propertyType,
        listing_type: form.listingType,
        title: form.title.trim(),
        description: form.description.trim(),
        category: toNullableString(form.category),
        price: Number(form.price),
        city: form.city.trim() || "Purulia",
        locality: toNullableString(form.locality),
        address: toNullableString(form.address),
        pincode: toNullableString(form.pincode),
        latitude: toNullableNumber(form.latitude),
        longitude: toNullableNumber(form.longitude),
        bedrooms: isPlot ? null : toNullableNumber(form.bedrooms),
        bathrooms: isPlot ? null : toNullableNumber(form.bathrooms),
        area_sqft: toNullableNumber(form.areaSqft),
        furnishing: isPlot ? null : toNullableString(form.furnishing),
        floor_number: isPlot ? null : toNullableNumber(form.floorNumber),
        total_floors: isPlot ? null : toNullableNumber(form.totalFloors),
        amenities: form.amenities,
        images: nextImages,
        contact_phone: toNullableString(form.contactPhone),
        contact_whatsapp: toNullableString(form.contactWhatsapp) ?? form.contactPhone.trim(),
        status: nextStatus,
        is_verified: nextVerified,
        is_featured: nextFeatured
      };
      const { data, error } = isAdminMode ? await updatePropertyByIdForAdmin(property.id, payload) : await updatePropertyByIdForOwner(property.id, ownerId, payload);
      if (error) {
        throw error;
      }
      const updatedProperty = { ...property, ...payload };
      if (removedImages.length > 0) {
        const cleanupResult = await deletePropertyImagesByUrls(removedImages);
        if (cleanupResult.error) {
          console.error("Failed to clean up removed property images:", cleanupResult.error);
          toast.error("Listing updated, but some removed images are still in storage");
        }
      }
      setProperty(updatedProperty);
      setForm(buildForm(updatedProperty));
      setValidationIssue(null);
      clearPendingImages();
      onSaved(updatedProperty);
      toast.success(
        options?.approve ? "Listing approved and published" : shouldReturnToReview ? "Changes saved and sent for admin approval" : "Listing updated successfully"
      );
      onOpenChange(false);
    } catch (error) {
      if (uploadedImageUrls.length > 0) {
        const rollbackResult = await deletePropertyImagesByUrls(uploadedImageUrls);
        if (rollbackResult.error) {
          console.error(
            "Failed to clean up uploaded images after save failure:",
            rollbackResult.error
          );
        }
      }
      console.error("Failed to update property:", error);
      toast.error(error instanceof Error ? error.message : "Failed to update listing");
    } finally {
      setSaving(false);
    }
  };
  const locationLine = [form.locality, form.city].filter(Boolean).join(", ");
  const displayImages = [...form.existingImages, ...pendingImages.map((image) => image.url)];
  const hasFieldError = (fieldId) => validationIssue?.fieldId === fieldId;
  const approvalNotice = !isAdminMode && property?.status === "active" && property.is_verified ? "Saving changes will send this listing back for admin approval before it shows publicly again." : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "top-[45%] flex h-[min(84vh,880px)] w-[min(96vw,1100px)] max-w-none translate-y-[-45%] flex-col overflow-hidden border-border/70 p-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { className: "border-b border-border px-6 py-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-2xl font-extrabold", children: "Listing Details" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { children: isAdminMode ? "Review every submitted detail, revise what you need, and approve the listing when it is ready to go live." : "Review everything about this property and edit any field before saving." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "scrollbar-hidden min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-6 py-5", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-[360px] items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }) }) : !property ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-[360px] items-center justify-center text-center text-sm text-muted-foreground", children: "This listing could not be loaded." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "overflow-hidden p-0", children: displayImages.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 p-2 sm:grid-cols-[minmax(0,2fr)_minmax(180px,0.9fr)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-xl bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: displayImages[0],
              alt: form.title,
              className: "h-[320px] w-full object-cover"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-1", children: displayImages.slice(1, 5).map((image, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "overflow-hidden rounded-xl bg-muted",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: image,
                  alt: `${form.title} ${index + 2}`,
                  className: "h-[76px] w-full object-cover sm:h-[74px]"
                }
              )
            },
            `${image}-${index}`
          )) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-[320px] items-center justify-center bg-muted text-sm text-muted-foreground", children: "No property images" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "space-y-4 p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary text-primary-foreground capitalize", children: [
              "For ",
              form.listingType
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "capitalize", children: form.propertyType }),
            form.isVerified ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-success text-success-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "mr-1 h-3 w-3" }),
              " Verified"
            ] }) : null,
            form.isFeatured ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-orange text-orange-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "mr-1 h-3 w-3" }),
              " Featured"
            ] }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-extrabold", children: form.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-center gap-1.5 text-sm text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-orange" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: locationLine || property.city })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl font-extrabold text-orange", children: Number(form.price) > 0 ? formatPrice(Number(form.price), form.listingType) : "Set price" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-medium capitalize", children: form.status })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Views" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-center gap-1 font-medium", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4 text-primary" }),
                " ",
                property.views
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Created" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-medium", children: new Date(property.created_at).toLocaleDateString("en-IN") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Updated" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-medium", children: new Date(property.updated_at).toLocaleDateString("en-IN") })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", className: "w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/properties/$id",
              params: { id: property.id },
              onClick: () => onOpenChange(false),
              children: "Open public page"
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold", children: "Basic Details" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid gap-4 md:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Owner Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.ownerType,
                onValueChange: (value) => setField("ownerType", value),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "individual", children: "Individual" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "broker", children: "Broker" })
                  ] })
                ]
              }
            )
          ] }),
          isAdminMode ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.status,
                onValueChange: (value) => setField("status", value),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: STATUS_OPTIONS.map((status) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: status, className: "capitalize", children: status }, status)) })
                ]
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Review Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5 rounded-md border border-border bg-muted/30 px-3 py-2 text-sm capitalize text-muted-foreground", children: form.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Property Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.propertyType,
                onValueChange: (value) => setForm((current) => ({
                  ...current,
                  propertyType: value,
                  category: "",
                  amenities: []
                })),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "residential", children: "Residential" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "commercial", children: "Commercial" })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Listing Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.listingType,
                onValueChange: (value) => setField("listingType", value),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "sale", children: "For Sale" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "rent", children: "For Rent" })
                  ] })
                ]
              }
            )
          ] }),
          isAdminMode ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2 grid gap-3 sm:grid-cols-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 rounded-lg border border-border px-3 py-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Checkbox,
                {
                  checked: form.isVerified,
                  onCheckedChange: (checked) => setField("isVerified", checked === true)
                }
              ),
              "Mark this listing as verified"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 rounded-lg border border-border px-3 py-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Checkbox,
                {
                  checked: form.isFeatured,
                  onCheckedChange: (checked) => setField("isFeatured", checked === true)
                }
              ),
              "Feature this listing on the site"
            ] })
          ] }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-title", children: "Title" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "listing-title",
                value: form.title,
                onChange: (event) => setField("title", event.target.value),
                "aria-invalid": hasFieldError("listing-title"),
                className: "mt-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/30"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-description", children: "Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "listing-description",
                rows: 5,
                value: form.description,
                onChange: (event) => setField("description", event.target.value),
                "aria-invalid": hasFieldError("listing-description"),
                className: "mt-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/30"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.category || EMPTY_SELECT,
                onValueChange: (value) => setForm((current) => ({
                  ...current,
                  category: value === EMPTY_SELECT ? "" : value,
                  bedrooms: value === "plot" ? "" : current.bedrooms,
                  bathrooms: value === "plot" ? "" : current.bathrooms,
                  furnishing: value === "plot" ? "" : current.furnishing,
                  floorNumber: value === "plot" ? "" : current.floorNumber,
                  totalFloors: value === "plot" ? "" : current.totalFloors
                })),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: EMPTY_SELECT, children: "None" }),
                    categoryOptions.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: option.value, children: option.label }, option.value))
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-price", children: form.listingType === "rent" ? "Monthly Rent (Rs)" : "Price (Rs)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "listing-price",
                type: "number",
                min: 0,
                value: form.price,
                onChange: (event) => setField("price", event.target.value),
                "aria-invalid": hasFieldError("listing-price"),
                className: "mt-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/30"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-5", children: [
        isPlotListing(form) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold", children: "Land Specifications" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 grid gap-4 sm:grid-cols-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-area", children: "Total Area (sq ft)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "listing-area",
                type: "number",
                min: 0,
                value: form.areaSqft,
                onChange: (event) => setField("areaSqft", event.target.value),
                className: "mt-1.5"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "mb-2 block", children: "Plot details" }),
            form.amenities.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: form.amenities.map((detail) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-foreground",
                children: detail
              },
              detail
            )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Plot details are included in the listing description." })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold", children: "Specifications" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-beds", children: "Bedrooms" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "listing-beds",
                  type: "number",
                  min: 0,
                  value: form.bedrooms,
                  onChange: (event) => setField("bedrooms", event.target.value),
                  "aria-invalid": hasFieldError("listing-beds"),
                  className: "mt-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/30"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-baths", children: "Bathrooms" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "listing-baths",
                  type: "number",
                  min: 0,
                  value: form.bathrooms,
                  onChange: (event) => setField("bathrooms", event.target.value),
                  "aria-invalid": hasFieldError("listing-baths"),
                  className: "mt-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/30"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-area", children: "Area (sq ft)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "listing-area",
                  type: "number",
                  min: 0,
                  value: form.areaSqft,
                  onChange: (event) => setField("areaSqft", event.target.value),
                  className: "mt-1.5"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Furnishing" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: form.furnishing || EMPTY_SELECT,
                  onValueChange: (value) => setField("furnishing", value === EMPTY_SELECT ? "" : value),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: EMPTY_SELECT, children: "None" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "furnished", children: "Furnished" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "semi-furnished", children: "Semi-Furnished" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "unfurnished", children: "Unfurnished" })
                    ] })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-floor", children: "Floor Number" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "listing-floor",
                  type: "number",
                  min: 0,
                  value: form.floorNumber,
                  onChange: (event) => setField("floorNumber", event.target.value),
                  className: "mt-1.5"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-total-floors", children: "Total Floors" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "listing-total-floors",
                  type: "number",
                  min: 0,
                  value: form.totalFloors,
                  onChange: (event) => setField("totalFloors", event.target.value),
                  className: "mt-1.5"
                }
              )
            ] })
          ] })
        ] }),
        !isPlotListing(form) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "mb-2 block", children: "Amenities" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: amenityOptions.map((amenity) => {
            const selected = form.amenities.includes(amenity);
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => toggleAmenity(amenity),
                className: `rounded-full border px-3 py-1.5 text-xs font-medium transition ${selected ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/50"}`,
                children: amenity
              },
              amenity
            );
          }) })
        ] }) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold", children: "Location & Contact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid gap-4 md:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-city", children: "City" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "listing-city",
                value: form.city,
                onChange: (event) => setField("city", event.target.value),
                className: "mt-1.5"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-locality", children: "Locality" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "listing-locality",
                value: form.locality,
                onChange: (event) => setField("locality", event.target.value),
                "aria-invalid": hasFieldError("listing-locality"),
                className: "mt-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/30"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-address", children: "Address" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "listing-address",
                rows: 3,
                value: form.address,
                onChange: (event) => setField("address", event.target.value),
                className: "mt-1.5"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-pincode", children: "Pincode" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "listing-pincode",
                value: form.pincode,
                onChange: (event) => setDigitsOnlyField("pincode", event.target.value, "Pincode"),
                className: "mt-1.5",
                inputMode: "numeric",
                maxLength: 6
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-phone", children: "Contact Phone" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "listing-phone",
                value: form.contactPhone,
                onChange: (event) => setDigitsOnlyField("contactPhone", event.target.value, "Contact phone"),
                "aria-invalid": hasFieldError("listing-phone"),
                className: "mt-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/30",
                inputMode: "numeric",
                maxLength: 15
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-latitude", children: "Latitude" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "listing-latitude",
                value: form.latitude,
                onChange: (event) => setField("latitude", event.target.value),
                className: "mt-1.5"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-longitude", children: "Longitude" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "listing-longitude",
                value: form.longitude,
                onChange: (event) => setField("longitude", event.target.value),
                className: "mt-1.5"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "listing-whatsapp", children: "WhatsApp" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "listing-whatsapp",
                value: form.contactWhatsapp,
                onChange: (event) => setDigitsOnlyField("contactWhatsapp", event.target.value, "WhatsApp number"),
                className: "mt-1.5",
                inputMode: "numeric",
                maxLength: 15
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "mt-3 flex items-center gap-2 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Checkbox,
                {
                  checked: !!form.contactPhone && form.contactWhatsapp === form.contactPhone,
                  onCheckedChange: (checked) => setField("contactWhatsapp", checked ? form.contactPhone : "")
                }
              ),
              "Use the same number for WhatsApp"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold", children: "Photos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "label",
            {
              onDragOver: (event) => event.preventDefault(),
              onDrop: (event) => {
                event.preventDefault();
                if (event.dataTransfer.files) {
                  addImages(event.dataTransfer.files);
                }
              },
              className: "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-6 text-center transition hover:border-primary hover:bg-primary/5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { className: "mb-2 h-8 w-8 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "Drop new images here or click to upload" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-muted-foreground", children: [
                  "Up to ",
                  MAX_IMAGES,
                  " total images"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "file",
                    accept: "image/*",
                    multiple: true,
                    className: "hidden",
                    onChange: (event) => {
                      if (event.target.files) {
                        addImages(event.target.files);
                        event.target.value = "";
                      }
                    }
                  }
                )
              ]
            }
          ),
          displayImages.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5", children: [
            form.existingImages.map((image, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "group relative overflow-hidden rounded-xl border border-border",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: image,
                      alt: `Existing ${index + 1}`,
                      className: "aspect-square h-full w-full object-cover"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setField(
                        "existingImages",
                        form.existingImages.filter((current) => current !== image)
                      ),
                      className: "absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-background/90 text-destructive shadow-sm transition opacity-100 sm:opacity-0 sm:group-hover:opacity-100",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
                    }
                  ),
                  index === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-2 left-2 rounded bg-primary px-2 py-1 text-[10px] font-semibold text-primary-foreground", children: "Cover" }) : null
                ]
              },
              image
            )),
            pendingImages.map((image, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "group relative overflow-hidden rounded-xl border border-border",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: image.url,
                      alt: `New ${index + 1}`,
                      className: "aspect-square h-full w-full object-cover"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => removePendingImage(index),
                      className: "absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-background/90 text-destructive shadow-sm transition opacity-100 sm:opacity-0 sm:group-hover:opacity-100",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-2 left-2 rounded bg-orange px-2 py-1 text-[10px] font-semibold text-orange-foreground", children: "New" })
                ]
              },
              image.url
            ))
          ] }) : null
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border px-6 py-4", children: [
      approvalNotice ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Alert, { className: "mb-4 border-primary/30 bg-primary/10 text-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertTitle, { children: "Admin review required" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDescription, { children: approvalNotice })
      ] }) : null,
      validationIssue ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Alert, { className: "mb-4 border-orange/40 bg-orange/10 text-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 text-orange" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertTitle, { children: "Complete the required fields" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDescription, { children: validationIssue.message })
      ] }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: () => onOpenChange(false), children: "Close" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          isAdminMode && property && (property.status !== "active" || !property.is_verified) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: () => saveChanges({ approve: true }),
              disabled: loading || saving || !property,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "h-4 w-4" }),
                "Approve & Publish"
              ]
            }
          ) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => saveChanges(),
              disabled: loading || saving || !property,
              className: "bg-orange text-orange-foreground hover:bg-orange/90",
              children: [
                saving ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-4 w-4" }),
                "Save Changes"
              ]
            }
          )
        ] })
      ] })
    ] })
  ] }) });
}
export {
  OwnerListingDialog as O
};
