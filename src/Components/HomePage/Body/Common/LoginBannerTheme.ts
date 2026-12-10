export type LoginBannerTheme = {
  ring: string;
  icon: string;
  button: string;
  bar: string;
  title: string;
  body: string;
  cta: string;
  onClick: () => void;
  /** Show LIS / RWS logo. */
  branded?: boolean;
};
