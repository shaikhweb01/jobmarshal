import { OnboardingForm } from "@/components/forms/onboarding/OnboardingForm";

export default async function OnboardingPage() {

  return (
    <div className="min-h-screen w-screen flex flex-col items-center justify-center py-10">
      <OnboardingForm />
    </div>
  );
}