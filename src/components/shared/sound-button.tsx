"use client";

import * as React from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useSound } from "@/hooks/use-sound";

const SoundButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ onClick, ...props }, ref) => {
    const [playClick] = useSound("/sounds/video-game-select.mp3");

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      playClick();
      if (onClick) {
        onClick(e);
      }
    };

    return <Button ref={ref} onClick={handleClick} {...props} />;
  }
);
SoundButton.displayName = "SoundButton";

export { SoundButton };
