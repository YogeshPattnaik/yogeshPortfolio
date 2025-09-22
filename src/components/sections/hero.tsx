
import Image from "next/image";
import { Section } from "@/components/shared/section";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const avatarImage = PlaceHolderImages.find((img) => img.id === "avatar");

  return (
    <Section id="hero" className="pt-24 md:pt-32">
      <GlassCard className="p-8 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-1 flex justify-center">
            {avatarImage && (
              <Image
                src={avatarImage.imageUrl}
                alt={avatarImage.description}
                data-ai-hint={avatarImage.imageHint}
                width={200}
                height={200}
                className="rounded-full object-cover border-4 border-white/50 shadow-lg aspect-square"
              />
            )}
          </div>
          <div className="md:col-span-2 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">
              Yogesh Pattnaik
            </h1>
            <p className="mt-2 text-xl md:text-2xl text-primary font-medium">
              Senior Software Developer & Team Lead
            </p>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto md:mx-0">
              With over 6 years of professional experience, I specialize in building modern, scalable web applications. My expertise lies in full-stack development, with a passion for creating intuitive user interfaces, robust backend systems, and leading project teams to success.
            </p>
            <div className="mt-6 flex gap-4 justify-center md:justify-start">
              <Button asChild>
                <a href="#projects">View My Work</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="#contact">Get in Touch</a>
              </Button>
            </div>
          </div>
        </div>
      </GlassCard>
    </Section>
  );
}
