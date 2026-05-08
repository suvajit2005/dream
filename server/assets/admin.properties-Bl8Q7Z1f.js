import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { t as toast, S as Search, d as cn, B as Button } from "./router-yDlmwWVK.js";
import { O as OwnerListingDialog } from "./OwnerListingDialog-Bw2oLDJy.js";
import { a as adminPageTitleClass, b as adminPageDescriptionClass, e as adminInputClass, f as adminSelectClass, c as adminSurfaceClass, g as adminTableHeadClass, h as adminTableHeaderCellClass, i as adminTableRowClass, j as adminStrongCellClass, k as adminTableCellClass, n as adminSubtleSurfaceClass, s as getPropertyStatusClass, m as adminIconButtonClass } from "./adminTheme-BtYnlkXj.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { c as getAdminProperties, d as updatePropertyStatus, e as approveProperty, f as deleteProperty } from "./admin-DFIz-xqb.js";
import { C as CircleCheckBig } from "./circle-check-big-ChCFVqFD.js";
import { E as Eye } from "./eye-BMNaZttp.js";
import { T as Trash2 } from "./trash-2-BGFszGmG.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./alert-tMfH7ZhE.js";
import "./PropertyCard-B1VEIoRY.js";
import "./chevron-left-f62f2U9F.js";
import "./loader-circle-CjxBbDNg.js";
import "./checkbox-B9icwIhH.js";
import "./select-Dy2Vlw4t.js";
import "./input-CxeWrBUX.js";
import "./label-vLnIV8_B.js";
import "./textarea-Cp233vTm.js";
import "./triangle-alert-DktFyKhH.js";
import "./save-BvpZL-6F.js";
function PropertiesPage() {
  const [properties, setProperties] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("");
  const [selectedListingId, setSelectedListingId] = reactExports.useState(null);
  const fetchProperties = reactExports.useCallback(async () => {
    setLoading(true);
    try {
      const {
        data,
        error
      } = await getAdminProperties({
        search,
        status: statusFilter || void 0,
        limit: 50
      });
      if (error) {
        throw error;
      }
      setProperties(data ?? []);
    } catch (error) {
      console.error("Failed to fetch properties:", error);
      toast.error("Failed to load properties");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);
  reactExports.useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);
  const handleStatusChange = async (propertyId, newStatus) => {
    try {
      const {
        error
      } = await updatePropertyStatus(propertyId, newStatus);
      if (error) {
        throw error;
      }
      setProperties((currentProperties) => currentProperties.map((property) => property.id === propertyId ? {
        ...property,
        status: newStatus
      } : property));
      toast.success("Status updated");
    } catch (error) {
      console.error("Failed to update status:", error);
      toast.error("Failed to update status");
    }
  };
  const handleApprove = async (propertyId) => {
    try {
      const {
        error
      } = await approveProperty(propertyId);
      if (error) {
        throw error;
      }
      setProperties((currentProperties) => currentProperties.map((property) => property.id === propertyId ? {
        ...property,
        status: "active",
        is_verified: true
      } : property));
      toast.success("Listing approved and published");
    } catch (error) {
      console.error("Failed to approve property:", error);
      toast.error("Failed to approve property");
    }
  };
  const handleDelete = async (propertyId) => {
    if (!confirm("Delete this property listing?")) {
      return;
    }
    try {
      const {
        error,
        cleanupError
      } = await deleteProperty(propertyId);
      if (error) {
        throw error;
      }
      setProperties((currentProperties) => currentProperties.filter((property) => property.id !== propertyId));
      if (selectedListingId === propertyId) {
        setSelectedListingId(null);
      }
      if (cleanupError) {
        console.error("Property deleted but image cleanup failed:", cleanupError);
        toast.error("Property deleted, but some storage images could not be removed");
        return;
      }
      toast.success("Property deleted");
    } catch (error) {
      console.error("Failed to delete property:", error);
      toast.error("Failed to delete property");
    }
  };
  const syncProperty = (updatedProperty) => {
    setProperties((currentProperties) => currentProperties.map((property) => property.id === updatedProperty.id ? {
      ...property,
      title: updatedProperty.title,
      price: updatedProperty.price,
      city: updatedProperty.city,
      property_type: updatedProperty.property_type,
      listing_type: updatedProperty.listing_type,
      status: updatedProperty.status,
      is_verified: updatedProperty.is_verified,
      is_featured: updatedProperty.is_featured
    } : property));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: adminPageTitleClass, children: "Property Management" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: adminPageDescriptionClass, children: "Review pending listings, correct submitted details, and approve properties before they appear publicly." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: cn(adminSurfaceClass, "p-6"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_auto]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500", size: 18 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "Search properties...", value: search, onChange: (event) => setSearch(event.target.value), className: cn("h-11 w-full rounded-xl pl-11", adminInputClass) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: statusFilter, onChange: (event) => setStatusFilter(event.target.value), className: adminSelectClass, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All statuses" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "pending", children: "Pending approval" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "active", children: "Active" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "sold", children: "Sold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "rented", children: "Rented" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "inactive", children: "Inactive" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: fetchProperties, className: "h-11 rounded-xl px-5", children: "Refresh" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: cn(adminSurfaceClass, "overflow-hidden"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[960px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: adminTableHeadClass, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: adminTableHeaderCellClass, children: "Title" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: adminTableHeaderCellClass, children: "Price" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: adminTableHeaderCellClass, children: "Location" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: adminTableHeaderCellClass, children: "Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: adminTableHeaderCellClass, children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: cn(adminTableHeaderCellClass, "text-center"), children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 6, className: "px-6 py-10 text-center text-sm text-slate-500 dark:text-slate-400", children: "Loading properties..." }) }) : properties.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 6, className: "px-6 py-10 text-center text-sm text-slate-500 dark:text-slate-400", children: "No properties found" }) }) : properties.map((property) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: adminTableRowClass, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-6 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn(adminStrongCellClass, "max-w-xs truncate"), children: property.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-slate-500 dark:text-slate-400", children: property.owner_display_name || property.owner_email || "Unknown owner" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-6 py-4 text-sm font-semibold text-orange-600 dark:text-orange-300", children: [
          "Rs. ",
          Number(property.price ?? 0).toLocaleString("en-IN")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: adminTableCellClass, children: property.city }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: adminTableCellClass, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn(adminSubtleSurfaceClass, "inline-flex px-3 py-1 text-xs font-medium capitalize text-slate-700 dark:text-slate-200"), children: property.property_type }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn(adminSubtleSurfaceClass, "inline-flex px-3 py-1 text-xs font-medium capitalize text-slate-700 dark:text-slate-200"), children: property.listing_type }),
          property.is_featured ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex rounded-full bg-amber-500/12 px-3 py-1 text-xs font-medium text-amber-600 dark:text-amber-300", children: "Featured" }) : null
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: adminTableCellClass, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: property.status, onChange: (event) => handleStatusChange(property.id, event.target.value), className: cn("rounded-full border px-3 py-1 text-xs font-semibold shadow-sm outline-none", getPropertyStatusClass(property.status)), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "pending", children: "Pending" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "active", children: "Active" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "sold", children: "Sold" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "rented", children: "Rented" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "inactive", children: "Inactive" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: property.is_verified ? "Verified and public" : "Waiting for approval" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: cn(adminTableCellClass, "text-center"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-center gap-1", children: [
          !property.is_verified || property.status !== "active" ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => handleApprove(property.id), className: cn(adminIconButtonClass, "text-emerald-600 dark:text-emerald-300"), title: "Approve and publish", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 16 }) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setSelectedListingId(property.id), className: adminIconButtonClass, title: "View and edit listing", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => handleDelete(property.id), className: cn(adminIconButtonClass, "text-rose-600 dark:text-rose-300"), title: "Delete property", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16 }) })
        ] }) })
      ] }, property.id)) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(OwnerListingDialog, { listingId: selectedListingId, open: selectedListingId != null, mode: "admin", onOpenChange: (open) => {
      if (!open) {
        setSelectedListingId(null);
      }
    }, onSaved: syncProperty })
  ] });
}
export {
  PropertiesPage as component
};
