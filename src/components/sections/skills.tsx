import { Section } from "@/components/shared/section";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { getResumeData } from "@/lib/resume";
import { Code2 } from "lucide-react";

export async function Skills() {
  const { resumeData, error } = await getResumeData();
  const skills = resumeData?.skills || [];

  if (error && skills.length === 0) {
    return (
      <Section id="skills">
        <div className="text-center p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
          <p className="text-yellow-700 dark:text-yellow-300 text-sm">{error}</p>
        </div>
      </Section>
    );
  }

  return (
    <Section id="skills">
      <GlassCard className="p-8">
        <div className="flex items-center justify-center gap-4 mb-6">
            <Code2 className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-center font-headline">
            Technical Skills
            </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {skills.map((skill, index) => (
            <Badge key={index} variant="secondary" className="text-base px-4 py-2 transition-transform hover:scale-105">
              {skill}
            </Badge>
          ))}
        </div>
      </GlassCard>
    </Section>
  );
}
