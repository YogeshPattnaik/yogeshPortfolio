"use client";

import Image from "next/image";
import { useState } from "react";
import { Section } from "@/components/shared/section";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { ZoomIn, ZoomOut, RotateCcw, X } from "lucide-react";
import { useSound } from "@/hooks/use-sound";

export function Hero() {
  const avatarImage = PlaceHolderImages.find((img) => img.id === "avatar");
  const [scale, setScale] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const [playClick] = useSound("/sounds/robotic-click.mp3");


  const handleZoomIn = () => setScale((prev) => Math.min(prev * 1.2, 3));
  const handleZoomOut = () => setScale((prev) => Math.max(prev / 1.2, 0.5));
  const handleResetZoom = () => setScale(1);

  return (
    <Section id="hero" className="pt-24 md:pt-32">
      <GlassCard className="p-8 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-1 flex justify-center">
            {avatarImage && (
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <button className="cursor-zoom-in transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-full">
                    <Image
                      src={avatarImage.imageUrl}
                      alt={avatarImage.description}
                      data-ai-hint={avatarImage.imageHint}
                      width={200}
                      height={200}
                      className="rounded-full object-cover border-4 border-primary/50 shadow-lg aspect-square"
                    />
                  </button>
                </DialogTrigger>
                <DialogContent className="p-0 border-0 bg-transparent w-auto max-w-[90vw] h-auto max-h-[80vh] flex items-center justify-center">
                  <div className="relative">
                    <Image
                      src={avatarImage.imageUrl}
                      alt={avatarImage.description}
                      width={800}
                      height={800}
                      className="max-w-full max-h-full object-contain rounded-lg transition-transform duration-200"
                      style={{ transform: `scale(${scale})` }}
                    />
                  </div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-background/50 backdrop-blur-sm rounded-full p-2 flex gap-2">
                    <Button variant="outline" size="icon" onClick={handleZoomIn} aria-label="Zoom In">
                      <ZoomIn className="h-5 w-5" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={handleZoomOut} aria-label="Zoom Out">
                      <ZoomOut className="h-5 w-5" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={handleResetZoom} aria-label="Reset Zoom">
                      <RotateCcw className="h-5 w-5" />
                    </Button>
                  </div>
                   <DialogClose className="absolute -top-2 -right-2 rounded-full bg-background/50 backdrop-blur-sm p-1 text-foreground opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                    <X className="h-5 w-5" />
                    <span className="sr-only">Close</span>
                  </DialogClose>
                </DialogContent>
              </Dialog>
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
              <Button asChild onClick={() => playClick()}>
                <a href="#projects">View My Work</a>
              </Button>
              <Button variant="outline" asChild onClick={() => playClick()}>
                <a href="#contact">Get in Touch</a>
              </Button>
            </div>
          </div>
        </div>
      </GlassCard>
    </Section>
  );
}
