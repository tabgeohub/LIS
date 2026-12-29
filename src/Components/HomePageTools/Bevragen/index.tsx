import { useContent } from "hooks/useContent";

/**
 * Placeholder for the kaartlagen query tool.
 * Wired from the tools tab; UI content is prepared for the next feature slice.
 */
export default function Bevragen() {
  const content = useContent();
  const title = content.layout.tabHeaders.bevragen;

  return (
    <div className="p-3 text-sm text-shell-text">
      <div
        className="space-y-2 rounded-card border border-shell-border bg-white p-3"
        role="status"
      >
        <p className="text-sm font-semibold leading-[22px] text-shell-text">
          {title}
        </p>
        <p className="text-sm leading-[22px] text-shell-caption">
          Deze functie is nog niet beschikbaar. Gebruik de legels / kaartlagen
          panelen om lagen te bekijken.
        </p>
      </div>
    </div>
  );
}
