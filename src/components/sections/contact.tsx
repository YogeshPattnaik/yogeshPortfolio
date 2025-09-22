"use client";

import { useEffect, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { sendContactMessage } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { useSound } from "@/hooks/use-sound";

import { Section } from "@/components/shared/section";
import { GlassCard } from "@/components/ui/glass-card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

const initialState = {
  message: "",
  errors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  const [playClick] = useSound("/sounds/robotic-click.mp3");

  return (
    <Button type="submit" disabled={pending} className="w-full" onClick={() => playClick()}>
      {pending ? "Sending..." : "Send Message"}
      <Send className="ml-2 h-4 w-4" />
    </Button>
  );
}

export function Contact() {
  const [state, formAction] = useActionState(sendContactMessage, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.errors) {
        toast({
          variant: "destructive",
          title: "Error",
          description: state.message,
        });
      } else {
        toast({
          title: "Success!",
          description: state.message,
        });
      }
    }
  }, [state, toast]);

  return (
    <Section id="contact">
      <GlassCard>
        <div className="p-8 md:p-12">
          <h2 className="text-3xl font-bold text-center font-headline">
            Get In Touch
          </h2>
          <p className="text-center text-muted-foreground mt-2 max-w-md mx-auto">
            Have a question or want to work together? Fill out the form below.
          </p>

          <form action={formAction} className="mt-8 max-w-lg mx-auto space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Your Name"
                required
                className="bg-background/50"
              />
              {state.errors?.name && (
                <p className="text-sm text-destructive mt-1">{state.errors.name}</p>
              )}
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="your.email@example.com"
                required
                className="bg-background/50"
              />
              {state.errors?.email && (
                <p className="text-sm text-destructive mt-1">{state.errors.email}</p>
              )}
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Your message..."
                required
                className="bg-background/50 min-h-[120px]"
              />
              {state.errors?.message && (
                <p className="text-sm text-destructive mt-1">{state.errors.message}</p>
              )}
            </div>
            <SubmitButton />
          </form>
        </div>
      </GlassCard>
    </Section>
  );
}
