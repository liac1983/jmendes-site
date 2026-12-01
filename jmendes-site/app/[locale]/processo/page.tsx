import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ProcessHero from "@/components/sections/process/process-hero";
import ProcessStep from "@/components/sections/process/process-step";
import ProcessTimeline from "@/components/sections/process/process-timeline";
import { processSteps } from "@/data/process";
import ServicesCTA from "@/components/sections/services/services-cta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "processo");
}

export default async function ProcessoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <main>
      <ProcessHero />

      {processSteps.map((step, index) => (
        <ProcessStep
          key={step.number}
          number={step.number}
          stepKey={step.key}
          image={step.image}
          icon={step.icon}
          reverse={index % 2 === 1}
        />
      ))}

      <ProcessTimeline />
      <ServicesCTA locale={locale} />
    </main>
  );
}
