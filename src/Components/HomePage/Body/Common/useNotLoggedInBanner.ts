import { useMemo, useRef, useState } from "react";
import { useAuth } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import { useArcGISAuth } from "Components/Common/ArcGISAuthProvider";
import { resolveLoginBannerTheme } from "./notLoggedInBannerTheme";
import {
  loginRedirect,
  logoutRequest,
  resolveBannerKind,
} from "./notLoggedInAuthHelpers";
import {
  useLoginBannerFocus,
  useLoginBannerVisibility,
} from "./useLoginBannerEffects";

export function useNotLoggedInBanner() {
  const { user, setUser } = useAuth();
  const { status } = useArcGISAuth();
  const [show, setShow] = useState(true);
  const primaryBtnRef = useRef<HTMLButtonElement | null>(null);
  const content = useContent();
  const kind = useMemo(
    () => status === "signedOut" || status === "expired" || status === "noRole"
      ? resolveBannerKind(user) : null,
    [user.user_id, user.role, status]
  );

  useLoginBannerVisibility(kind, setShow);
  useLoginBannerFocus(show, primaryBtnRef);

  const theme = useMemo(() => {
    if (!kind) return null;
    const result = resolveLoginBannerTheme({
      kind,
      content,
      onLogin: loginRedirect,
      onLogout: () => logoutRequest(setUser),
    });
    return status === "expired" ? { ...result, title: "Uw sessie is verlopen", body: "Log opnieuw in om de applicatie te gebruiken." } : result;
  }, [kind, content, setUser, status]);

  return { show, kind, theme, primaryBtnRef };
}
