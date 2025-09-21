import { Section } from "@/components/shared/section";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { socialLinks } from "@/lib/data";

export function Socials() {
  return (
    <Section id="socials">
      <GlassCard className="p-8">
        <h2 className="text-2xl font-bold text-center font-headline">
          Connect With Me
        </h2>
        <p className="text-center text-muted-foreground mt-2">
          Find me on social media
        </p>
        <div className="mt-6 flex justify-center gap-4">
          {socialLinks.map((social) => (
            <Button
              key={social.id}
              variant="outline"
              size="icon"
              asChild
              className="rounded-full h-12 w-12 transition-transform hover:scale-110"
              aria-label={social.label}
            >
              <a href={social.href} target="_blank" rel="noopener noreferrer">
                <social.icon className="h-5 w-5" style={{ filter: `drop-shadow(0 0 2px hsl(var(--primary) / 0.5))`}} />
              </a>
            </Button>
          ))}
        </div>
      </GlassCard>
    </Section>
  );
}
