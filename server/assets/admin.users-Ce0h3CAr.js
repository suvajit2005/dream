import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { c as createLucideIcon, t as toast, S as Search, d as cn, B as Button, T as Dialog, V as DialogContent, W as DialogHeader, Y as DialogTitle, $ as User, m as Phone, p as MessageCircle, M as MapPin } from "./router-yDlmwWVK.js";
import { a as adminPageTitleClass, b as adminPageDescriptionClass, e as adminInputClass, f as adminSelectClass, c as adminSurfaceClass, g as adminTableHeadClass, h as adminTableHeaderCellClass, i as adminTableRowClass, j as adminStrongCellClass, k as adminTableCellClass, l as getRoleBadgeClass, m as adminIconButtonClass, n as adminSubtleSurfaceClass, o as adminInsetPanelClass, p as adminFieldLabelClass, q as adminNoteClass, r as adminDialogContentClass } from "./adminTheme-BtYnlkXj.js";
import { C as Card } from "./card-BE7GWJg0.js";
import { I as Input } from "./input-CxeWrBUX.js";
import { a as getAdminUsers, u as updateUserRole, b as getUserWithDetails } from "./admin-DFIz-xqb.js";
import { E as Eye } from "./eye-BMNaZttp.js";
import { T as Trash2 } from "./trash-2-BGFszGmG.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode);
function UsersPage() {
  const [users, setUsers] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [search, setSearch] = reactExports.useState("");
  const [roleFilter, setRoleFilter] = reactExports.useState("");
  const [editingUser, setEditingUser] = reactExports.useState(null);
  const [selectedUser, setSelectedUser] = reactExports.useState(null);
  const [userDetailsModalOpen, setUserDetailsModalOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    fetchUsers();
  }, [search, roleFilter]);
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const {
        data,
        error
      } = await getAdminUsers({
        search,
        role: roleFilter || void 0,
        limit: 50
      });
      if (error) {
        console.error("RPC error details:", {
          error,
          data
        });
        throw error;
      }
      setUsers(data || []);
    } catch (error) {
      console.error("Failed to fetch users:", error?.message || error);
      toast.error(`Failed to load users: ${error?.message || "Unknown error"}`);
    } finally {
      setLoading(false);
    }
  };
  const handleUpdateRole = async (userId, newRole) => {
    try {
      const {
        error
      } = await updateUserRole(userId, newRole);
      if (error) {
        throw error;
      }
      setUsers((currentUsers) => currentUsers.map((user) => user.id === userId ? {
        ...user,
        role: newRole
      } : user));
      setEditingUser(null);
      toast.success("User role updated");
    } catch (error) {
      console.error("Failed to update user role:", error);
      toast.error("Failed to update user role");
    }
  };
  const handleViewUserDetails = async (userId) => {
    try {
      const {
        data,
        error
      } = await getUserWithDetails(userId);
      if (error) throw error;
      setSelectedUser(data);
      setUserDetailsModalOpen(true);
    } catch (error) {
      console.error("Failed to fetch user details:", error);
      toast.error("Failed to load user details");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: adminPageTitleClass, children: "User Management" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: adminPageDescriptionClass, children: "Manage platform users and adjust their access without fighting the theme." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: cn(adminSurfaceClass, "p-6"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_auto]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500", size: 18 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { placeholder: "Search by name or email...", value: search, onChange: (e) => setSearch(e.target.value), className: cn("h-11 rounded-xl pl-11", adminInputClass) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: roleFilter, onChange: (e) => setRoleFilter(e.target.value), className: adminSelectClass, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All roles" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "buyer", children: "Buyer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "seller", children: "Seller" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "broker", children: "Broker" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "admin", children: "Admin" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: fetchUsers, className: "h-11 rounded-xl px-5", children: "Refresh" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: cn(adminSurfaceClass, "overflow-hidden"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[760px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: adminTableHeadClass, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: adminTableHeaderCellClass, children: "Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: adminTableHeaderCellClass, children: "Email" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: adminTableHeaderCellClass, children: "Role" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: adminTableHeaderCellClass, children: "Phone" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: adminTableHeaderCellClass, children: "Joined" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: cn(adminTableHeaderCellClass, "text-center"), children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 6, className: "px-6 py-10 text-center text-sm text-slate-500 dark:text-slate-400", children: "Loading users..." }) }) : users.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 6, className: "px-6 py-10 text-center text-sm text-slate-500 dark:text-slate-400", children: "No users found" }) }) : users.map((user) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: adminTableRowClass, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: adminStrongCellClass, children: user.display_name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: adminTableCellClass, children: user.email }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: adminTableCellClass, children: editingUser?.id === user.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: editingUser.newRole, onChange: (e) => setEditingUser({
          ...editingUser,
          newRole: e.target.value
        }), className: cn(adminSelectClass, "h-9 rounded-lg px-3 py-0 text-xs"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "buyer", children: "Buyer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "seller", children: "Seller" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "broker", children: "Broker" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "admin", children: "Admin" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: getRoleBadgeClass(user.role), children: user.role }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: adminTableCellClass, children: user.phone || "Not added" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: adminTableCellClass, children: new Date(user.created_at).toLocaleDateString() }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: cn(adminTableCellClass, "text-center"), children: editingUser?.id === user.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", className: "rounded-lg", onClick: () => handleUpdateRole(user.id, editingUser.newRole), children: "Save" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", className: "rounded-lg", onClick: () => setEditingUser(null), children: "Cancel" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => handleViewUserDetails(user.id), className: adminIconButtonClass, title: "View details", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setEditingUser({
            id: user.id,
            newRole: user.role
          }), className: adminIconButtonClass, title: "Edit role", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 16 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: cn(adminIconButtonClass, "opacity-45"), title: "Delete user", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16 }) })
        ] }) })
      ] }, user.id)) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: userDetailsModalOpen, onOpenChange: setUserDetailsModalOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: cn(adminDialogContentClass, "max-w-2xl"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-xl text-slate-900 dark:text-slate-50", children: "User Details" }) }),
      selectedUser && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn(adminSubtleSurfaceClass, "flex flex-col gap-4 p-5 sm:flex-row sm:items-center"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:bg-primary/15 dark:text-primary", children: selectedUser.avatar_url ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: selectedUser.avatar_url, alt: selectedUser.display_name, className: "h-16 w-16 rounded-2xl object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 30 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-semibold text-slate-900 dark:text-slate-50", children: selectedUser.display_name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-slate-600 dark:text-slate-300", children: selectedUser.email }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: getRoleBadgeClass(selectedUser.role), children: selectedUser.role }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-lg font-semibold text-slate-900 dark:text-slate-50", children: "Contact Information" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid grid-cols-1 gap-4 md:grid-cols-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: adminInsetPanelClass, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: adminFieldLabelClass, children: "Primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm text-slate-700 dark:text-slate-200", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Email:" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: selectedUser.email })
                ] }),
                selectedUser.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 16, className: "text-slate-500 dark:text-slate-400" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: selectedUser.phone })
                ] }),
                selectedUser.whatsapp && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 16, className: "text-slate-500 dark:text-slate-400" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: selectedUser.whatsapp })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: adminInsetPanelClass, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: adminFieldLabelClass, children: "Profile" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm text-slate-700 dark:text-slate-200", children: [
                selectedUser.city && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 16, className: "text-slate-500 dark:text-slate-400" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: selectedUser.city })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Owner Type:" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2", children: selectedUser.owner_type || "Not specified" })
                ] })
              ] })
            ] })
          ] })
        ] }),
        selectedUser.bio && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-lg font-semibold text-slate-900 dark:text-slate-50", children: "Bio" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-700 dark:text-slate-200", children: selectedUser.bio })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-lg font-semibold text-slate-900 dark:text-slate-50", children: "Account Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: adminInsetPanelClass, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: adminFieldLabelClass, children: "Onboarding" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset", selectedUser.onboarded ? "bg-emerald-100 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/18 dark:text-emerald-200 dark:ring-emerald-400/20" : "bg-amber-100 text-amber-700 ring-amber-200 dark:bg-amber-500/18 dark:text-amber-200 dark:ring-amber-400/20"), children: selectedUser.onboarded ? "Complete" : "Pending" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: adminInsetPanelClass, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: adminFieldLabelClass, children: "Joined" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-slate-700 dark:text-slate-200", children: new Date(selectedUser.created_at).toLocaleDateString() })
            ] })
          ] })
        ] }),
        selectedUser.preferences && Object.keys(selectedUser.preferences).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-lg font-semibold text-slate-900 dark:text-slate-50", children: "Preferences" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn(adminInsetPanelClass, "mt-4 overflow-x-auto"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "text-sm text-slate-700 dark:text-slate-200", children: JSON.stringify(selectedUser.preferences, null, 2) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-slate-200/80 pt-4 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Created: ",
            new Date(selectedUser.created_at).toLocaleString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Updated: ",
            new Date(selectedUser.updated_at).toLocaleString()
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: adminNoteClass, children: "Delete controls are intentionally disabled here until that workflow is wired up." })
      ] })
    ] }) })
  ] });
}
export {
  UsersPage as component
};
