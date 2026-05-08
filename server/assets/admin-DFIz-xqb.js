import { s as supabase, h as deletePropertyImagesByUrls, l as deletePropertyById } from "./router-yDlmwWVK.js";
function isMissingRpcError(error) {
  if (!error || typeof error !== "object") {
    return false;
  }
  const code = "code" in error && typeof error.code === "string" ? error.code : "";
  const message = "message" in error && typeof error.message === "string" ? error.message : "";
  return code === "PGRST202" || code === "42883" || message.includes("Could not find the function") || message.includes("does not exist");
}
async function getAdminUsers(filters) {
  return supabase.rpc("get_admin_users_rpc", {
    p_search: filters?.search || null,
    p_role: filters?.role || null,
    p_limit: filters?.limit,
    p_offset: filters?.offset || 0
  });
}
async function getUserWithDetails(userId) {
  const { data, error } = await supabase.rpc("get_admin_user_details_rpc", {
    p_user_id: userId
  });
  return {
    data: data?.[0] || null,
    error
  };
}
async function updateUserRole(userId, role) {
  return supabase.rpc("update_user_role_rpc", {
    p_user_id: userId,
    p_new_role: role
  });
}
async function getAdminProperties(filters) {
  return supabase.rpc("get_admin_properties_rpc", {
    p_search: filters?.search || null,
    p_status: filters?.status || null,
    p_property_type: filters?.propertyType || null,
    p_listing_type: filters?.listingType || null,
    p_limit: filters?.limit,
    p_offset: filters?.offset || 0
  });
}
async function updatePropertyStatus(propertyId, status) {
  return supabase.rpc("update_property_status_rpc", {
    p_property_id: propertyId,
    p_new_status: status
  });
}
async function verifyProperty(propertyId, verified) {
  return supabase.rpc("verify_property_rpc", {
    p_property_id: propertyId,
    p_verified: verified
  });
}
async function deleteProperty(propertyId) {
  const rpcResult = await supabase.rpc("admin_delete_property_rpc", {
    p_property_id: propertyId
  });
  if (!rpcResult.error) {
    const imageUrls = Array.isArray(rpcResult.data) ? rpcResult.data.filter((value) => typeof value === "string") : [];
    if (imageUrls.length === 0) {
      return { error: null, cleanupError: null };
    }
    const cleanupResult = await deletePropertyImagesByUrls(imageUrls);
    return { error: null, cleanupError: cleanupResult.error };
  }
  if (!isMissingRpcError(rpcResult.error)) {
    return { error: rpcResult.error, cleanupError: null };
  }
  return deletePropertyById(propertyId);
}
async function approveProperty(propertyId) {
  const rpcResult = await supabase.rpc("approve_property_rpc", {
    p_property_id: propertyId
  });
  if (!rpcResult.error) {
    return { data: null, error: null };
  }
  if (!isMissingRpcError(rpcResult.error)) {
    return { data: null, error: rpcResult.error };
  }
  const statusResult = await updatePropertyStatus(propertyId, "active");
  if (statusResult.error) {
    return { data: null, error: statusResult.error };
  }
  const verifyResult = await verifyProperty(propertyId, true);
  if (verifyResult.error) {
    return { data: null, error: verifyResult.error };
  }
  return { data: null, error: null };
}
async function getDashboardStats() {
  const { data, error } = await supabase.rpc("get_dashboard_stats_rpc");
  if (error || !data?.[0]) {
    return {
      totalUsers: 0,
      totalProperties: 0,
      activeListings: 0,
      pendingApprovals: 0,
      soldRented: 0
    };
  }
  const stats = data[0];
  return {
    totalUsers: Number(stats.total_users) || 0,
    totalProperties: Number(stats.total_properties) || 0,
    activeListings: Number(stats.active_listings) || 0,
    pendingApprovals: Number(stats.pending_approvals) || 0,
    soldRented: Number(stats.sold_rented) || 0
  };
}
export {
  getAdminUsers as a,
  getUserWithDetails as b,
  getAdminProperties as c,
  updatePropertyStatus as d,
  approveProperty as e,
  deleteProperty as f,
  getDashboardStats as g,
  updateUserRole as u
};
