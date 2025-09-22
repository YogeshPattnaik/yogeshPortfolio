import { Section } from "@/components/shared/section";
import { GlassCard } from "@/components/ui/glass-card";
import { GraduationCap } from "lucide-react";
import { getResumeData } from "@/lib/resume";

export async function Education() {
  const { resumeData, error } = await getResumeData();
  const educationData = resumeData?.education || [];

  if (error && educationData.length === 0) {
    return (
      <Section id="education">
        <h2 className="text-3xl font-bold text-center font-headline mb-12">
          Education
        </h2>
        <div className="text-center p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
          <p className="text-yellow-700 dark:text-yellow-300 text-sm">{error}</p>
        </div>
      </Section>
    );
  }

  return (
    <Section id="education">
      <h2 className="text-3xl font-bold text-center font-headline mb-12">
        Education
      </h2>
      <div className="relative">
        <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-border/50" aria-hidden="true" />
        <div className="space-y-12">
          {educationData.map((item, index) => (
            <div
              key={item.id}
              className={`relative flex items-center ${
                index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row" // Swapped for visual balance
              }`}
            >
              <div className="hidden md:flex w-1/2" />
              <div className="hidden md:flex justify-center w-12">
                <div className="z-10 bg-background border-2 border-primary w-10 h-10 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <GlassCard className="p-6">
                  <p className="text-sm text-muted-foreground">{item.date}</p>
                  <h3 className="font-bold text-lg mt-1">{item.degree}</h3>
                  <p className="text-primary font-semibold text-md">
                    {item.institution}
                  </p>
                </GlassCard>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
