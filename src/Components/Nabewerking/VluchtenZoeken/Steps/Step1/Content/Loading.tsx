import { FaMapMarkedAlt } from "react-icons/fa";

export default function Loading() {
  return (
    <>
      {[1, 2, 3, 4, 5, 6].map((index) => (
        <div key={index} className="border-b border-border p-lis-row">
          <div className="flex gap-lis-row">
            <div className="w-[10%]">
              <FaMapMarkedAlt className="size-6 text-text-disabled" aria-hidden />
            </div>
            <div className="w-[90%] space-y-1.5">
              <div className="h-2 w-60 animate-pulse rounded-full bg-field-disabled" />
              <div className="h-1.5 w-40 animate-pulse rounded-full bg-surface-sunken" />
              <div className="h-1.5 w-32 animate-pulse rounded-full bg-surface-sunken" />
              <div className="h-1.5 w-36 animate-pulse rounded-full bg-surface-sunken" />
              <div className="h-1.5 w-44 animate-pulse rounded-full bg-surface-sunken" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
