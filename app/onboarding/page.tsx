"use client";

import OnboardingForm from "@/features/onboarding/components/OnboardingForm";
import { useSearchParams } from "next/navigation";

export default function OnboardingPage() {
  const params = useSearchParams();
  const name = params.get("name");
  return (
    <div className="flex flex-col items-center justify-center">
      <h2 className="text-xl font-semibold text-gray-900 tracking-tight mt-20">
        Formulario de onboarding
      </h2>
      <h3 className="text-gray-600 tracking-tight italic">{name}</h3>
      <div className="w-full  max-w-100 pb-10">
        <OnboardingForm />
      </div>
    </div>
  );
}
