import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-CPmHJ1IX.js";
import { u as useNavigate, a0 as Route, s as supabase } from "./router-yDlmwWVK.js";
import { L as LoaderCircle } from "./loader-circle-CjxBbDNg.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function normalizeRedirect(redirect) {
  return redirect?.startsWith("/") ? redirect : "/dashboard";
}
function AuthCallbackPage() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const redirectTo = normalizeRedirect(search.redirect);
  reactExports.useEffect(() => {
    const handleCallback = async () => {
      try {
        const {
          data: {
            session
          },
          error: sessionError
        } = await supabase.auth.getSession();
        if (sessionError) {
          console.error("Session error:", sessionError);
          navigate({
            to: "/auth",
            search: {
              error: "session_error"
            }
          });
          return;
        }
        if (session) {
          window.location.assign(redirectTo);
        } else {
          const hash = window.location.hash;
          if (hash.includes("error=")) {
            const errorMatch = hash.match(/error=([^&]*)/);
            const error = errorMatch ? decodeURIComponent(errorMatch[1]) : "Unknown error";
            console.error("OAuth error:", error);
            navigate({
              to: "/auth",
              search: {
                error
              }
            });
          } else {
            navigate({
              to: "/auth"
            });
          }
        }
      } catch (error) {
        console.error("OAuth callback error:", error);
        navigate({
          to: "/auth",
          search: {
            error: "callback_error"
          }
        });
      }
    };
    handleCallback();
  }, [navigate, redirectTo]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mx-auto h-8 w-8 animate-spin text-primary" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-muted-foreground", children: "Completing sign-in..." })
  ] }) });
}
export {
  AuthCallbackPage as component
};
