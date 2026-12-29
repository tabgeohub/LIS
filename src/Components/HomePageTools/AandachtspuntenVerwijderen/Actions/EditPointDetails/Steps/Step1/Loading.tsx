import { useContent } from "hooks/useContent";
import { CgSpinner } from "react-icons/cg";

export default function Loading() {
  const content = useContent();

  return (
    <div className="absolute left-0 top-0 z-10 flex h-full w-full items-center justify-center bg-shell-surface/80">
      <div className="flex flex-col items-center justify-center">
        <CgSpinner className="animate-spin text-6xl text-primary motion-reduce:animate-none" />
        <p className="text-sm text-shell-label">
          {content.tools.aandachtspuntenVerwijderen.editPoint.step2.loading}
        </p>
      </div>
    </div>
  );
}
