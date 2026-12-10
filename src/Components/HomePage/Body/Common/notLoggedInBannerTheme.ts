import type { Content } from "hooks/useContent";
import type { LoginBannerTheme } from "./LoginBannerTheme";

export function resolveLoginBannerTheme(input: {
  kind: "notLoggedIn" | "noRole";
  content: Content;
  onLogin: () => void;
  onLogout: () => void;
}): LoginBannerTheme {
  if (input.kind === "notLoggedIn") {
    return {
      ring: "ring-primary/15",
      icon: "text-primary",
      button:
        "bg-primary hover:bg-primary-hover focus-visible:ring-primary/40 text-white",
      bar: "bg-primary",
      title: input.content.layout.login.notLoggedInWarning.title,
      body: input.content.layout.login.notLoggedInWarning.body,
      cta: input.content.layout.login.notLoggedInWarning.cta,
      onClick: input.onLogin,
      branded: true,
    };
  }

  return {
    ring: "ring-warning/25",
    icon: "text-danger",
    button:
      "bg-danger hover:bg-danger/90 focus-visible:ring-danger/40 text-white",
    bar: "bg-danger",
    title: input.content.layout.login.noRoleWarning.title,
    body: input.content.layout.login.noRoleWarning.body,
    cta: input.content.layout.login.noRoleWarning.cta,
    onClick: input.onLogout,
    branded: false,
  };
}
