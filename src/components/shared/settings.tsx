"use client";

import { useTheme } from "next-themes";
import { Moon, Sun, Settings as SettingsIcon, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useEffect, useState } from "react";

export function Settings() {
  const { setTheme, resolvedTheme } = useTheme();
  const [transparency, setTransparency] = useState(0.4);
  const [fontSize, setFontSize] = useState(1.0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const root = document.documentElement;
    const storedTransparency = localStorage.getItem("glass-transparency");
    const storedFontSize = localStorage.getItem("font-size");

    if (storedTransparency) {
      const value = parseFloat(storedTransparency);
      setTransparency(value);
      root.style.setProperty('--card-bg-light', `hsla(240, 67%, 97%, ${value})`);
      root.style.setProperty('--card-bg-dark', `hsla(240, 10%, 15%, ${value})`);
    }
     if (storedFontSize) {
      const value = parseFloat(storedFontSize);
      setFontSize(value);
      root.style.setProperty('--font-scale', value.toString());
    }
  }, []);

  const handleTransparencyChange = (value: number[]) => {
    const newTransparency = value[0];
    setTransparency(newTransparency);
    const root = document.documentElement;
    root.style.setProperty('--card-bg-light', `hsla(240, 67%, 97%, ${newTransparency})`);
    root.style.setProperty('--card-bg-dark', `hsla(240, 10%, 15%, ${newTransparency})`);
    localStorage.setItem("glass-transparency", newTransparency.toString());
  };
  
  const handleFontSizeChange = (value: number[]) => {
    const newSize = value[0];
    setFontSize(newSize);
    const root = document.documentElement;
    root.style.setProperty('--font-scale', newSize.toString());
    localStorage.setItem("font-size", newSize.toString());
  };


  if (!isMounted) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="icon" className="rounded-full h-12 w-12 shadow-lg">
            <SettingsIcon className="h-6 w-6 animate-spin-slow" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 mr-4 mb-2">
          <div className="grid gap-4">
            <div className="space-y-2">
              <h4 className="font-medium leading-none">Appearance</h4>
              <p className="text-sm text-muted-foreground">
                Customize the look and feel of the portfolio.
              </p>
            </div>
            <div className="grid gap-2">
              <Label>Theme</Label>
              <div className="flex items-center space-x-2">
                <Button variant={resolvedTheme === 'light' ? 'default' : 'outline'} size="icon" onClick={() => setTheme("light")}>
                  <Sun className="h-4 w-4" />
                </Button>
                <Button variant={resolvedTheme === 'dark' ? 'default' : 'outline'} size="icon" onClick={() => setTheme("dark")}>
                  <Moon className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => setTheme("system")}>
                  <Monitor className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="transparency">Glass Transparency</Label>
              <Slider
                id="transparency"
                min={0.1}
                max={0.8}
                step={0.05}
                value={[transparency]}
                onValueChange={handleTransparencyChange}
              />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="font-size">Font Size</Label>
              <Slider
                id="font-size"
                min={0.8}
                max={1.2}
                step={0.05}
                value={[fontSize]}
                onValueChange={handleFontSizeChange}
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
