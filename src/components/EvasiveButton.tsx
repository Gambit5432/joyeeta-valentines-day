import { useCallback, useRef, useMemo } from "react";

const NO_BUTTON_TEXTS = [
  "No 😢",        // 0
  "No 😢",        // 1
  "No 😢",        // 2
  "Are you sure, Joyeeta?", // 3
  "Are you sure, Joyeeta?", // 4
  "Are you sure, Joyeeta?", // 5
  "You're persistent! 😤",  // 6
  "You're persistent! 😤",  // 7
  "You're persistent! 😤",  // 8
];
const FINAL_TEXT = "Just click the big green one already! 😂";

interface EvasiveButtonProps {
  attempts: number;
  onEvade: () => void;
}

const EvasiveButton = ({ attempts, onEvade }: EvasiveButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Play boing sound on evade
  const playBoingSound = useCallback(() => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.2);
    } catch {
      // Audio not available
    }
  }, []);

  const evade = useCallback(() => {
    if (!buttonRef.current) return;

    const btn = buttonRef.current;
    const margin = 30;
    const maxX = window.innerWidth - btn.offsetWidth - margin;
    const maxY = window.innerHeight - btn.offsetHeight - margin;

    const randomX = Math.random() * maxX + margin / 2;
    const randomY = Math.random() * maxY + margin / 2;

    btn.style.position = "fixed";
    btn.style.left = `${randomX}px`;
    btn.style.top = `${randomY}px`;
    btn.style.zIndex = "50";
    btn.style.transition = "all 0.15s ease-out";

    playBoingSound();
    onEvade();
  }, [onEvade, playBoingSound]);

  // Shrink every 3rd miss
  const shrinkSteps = Math.floor(attempts / 3);
  const scale = Math.max(0.4, 1 - shrinkSteps * 0.1);

  // Escalating text
  const label = useMemo(() => {
    if (attempts >= NO_BUTTON_TEXTS.length) return FINAL_TEXT;
    return NO_BUTTON_TEXTS[attempts];
  }, [attempts]);

  return (
    <button
      ref={buttonRef}
      onMouseEnter={evade}
      onTouchStart={(e) => {
        e.preventDefault();
        evade();
      }}
      onClick={(e) => {
        e.preventDefault();
        evade();
      }}
      className="whitespace-nowrap rounded-full border-2 border-border bg-muted px-8 py-3 font-body font-semibold text-muted-foreground transition-all hover:shadow-lg"
      style={{ transform: `scale(${scale})` }}
    >
      {label}
    </button>
  );
};

export default EvasiveButton;
