import { Suspense } from "react";
import { VisaDetailsPage } from "@/components/visa/VisaDetailsPage";

export default function VisaDetailsRoute() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-full items-center justify-center p-8 text-[14px] text-slate-500">
          Loading visa details…
        </div>
      }
    >
      <VisaDetailsPage />
    </Suspense>
  );
}
