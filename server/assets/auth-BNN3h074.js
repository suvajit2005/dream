import { s as supabase } from "./router-yDlmwWVK.js";
function toAuthResponseError(error) {
  return {
    data: {
      user: null,
      session: null
    },
    error
  };
}
async function signUpWithEmail(data) {
  try {
    const response = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          display_name: data.displayName || data.email.split("@")[0],
          phone: data.phone || null,
          role: data.role || "buyer",
          owner_type: data.ownerType || null
        }
      }
    });
    if (response.error) return response;
    return response;
  } catch (error) {
    console.error("Sign up error:", error);
    return toAuthResponseError(error);
  }
}
async function signInWithEmail(data) {
  try {
    const response = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password
    });
    if (response.error) return response;
    return response;
  } catch (error) {
    console.error("Sign in error:", error);
    return toAuthResponseError(error);
  }
}
async function signInWithOAuth(provider, redirect) {
  try {
    const callbackUrl = new URL(`${window.location.origin}/auth/callback`);
    if (redirect) {
      callbackUrl.searchParams.set("redirect", redirect);
    }
    const response = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: callbackUrl.toString()
      }
    });
    if (response.error) return response;
    return response;
  } catch (error) {
    console.error("OAuth sign in error:", error);
    return toAuthResponseError(error);
  }
}
async function updateCurrentUserPassword(data) {
  try {
    const response = await supabase.auth.updateUser({
      password: data.password
    });
    if (response.error) {
      throw response.error;
    }
    return response;
  } catch (error) {
    console.error("Update current user password error:", error);
    return toAuthResponseError(error);
  }
}
export {
  signUpWithEmail as a,
  signInWithOAuth as b,
  signInWithEmail as s,
  updateCurrentUserPassword as u
};
