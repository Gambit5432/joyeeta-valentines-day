import { useState, useCallback, useRef } from "react";
import confetti from "canvas-confetti";
import EvasiveButton from "@/components/EvasiveButton";
import FloatingHearts from "@/components/FloatingHearts";
import TypewriterText from "@/components/TypewriterText";
import DateTicket from "@/components/DateTicket";

const ASKING_GIF = "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif";

const LOVE_LETTER = `Dear Cutie,

I know I’m 1573 Km away right now, and sometimes these screens feel like they are not enough to hold everything I feel for you. I know we have our moments,the silly arguments and the little fights that happen when the distance gets frustrating.

I miss you so incredibly bad it hurts, Soon when I miss u I can just take a Rapido or Cab to your place love and there will be surprise visits if I get my work finished quickly. We will finally be in the same state (Soon sharing the same pin code🤞)

We will also go cafe hopping, going to little dates on the weekend in Church Street having Milano and various delicacies. Also we will go to the Arcade babe❤️

You are my favorite person, my favorite yapper, and my entire heart. 

I can’t wait to be the person who’s actually there to cheer you on, not just through a screen🥲

So, Joyeeta... will you be my Valentine? (And my favorite person to see every weekend?)

With all my love,

Gourab 💕`;

// Heart shape for confetti
const heartShape = confetti.shapeFromPath({
  path: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
});

const Index = () => {
  const [accepted, setAccepted] = useState(false);
  const [noAttempts, setNoAttempts] = useState(0);
  const [showLetter, setShowLetter] = useState(false);
  const yesButtonRef = useRef<HTMLButtonElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioFileRef = useRef<HTMLAudioElement | null>(null);

  // Play a short, pleasant melody using the Web Audio API (fallback)
  const playSynth = useCallback(() => {
    try {
      if (!audioCtxRef.current) {
        const Ctx = (window as any).AudioContext || (window as any).webkitAudioContext;
        audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current!;

      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, now);
      master.connect(ctx.destination);
      master.gain.exponentialRampToValueAtTime(0.4, now + 0.02);

      const notes = [660, 880, 990, 880, 660];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.25);
        env.gain.setValueAtTime(0, now + i * 0.25);
        env.gain.linearRampToValueAtTime(1.0, now + i * 0.25 + 0.02);
        env.gain.linearRampToValueAtTime(0.0001, now + i * 0.25 + 0.22);
        osc.connect(env);
        env.connect(master);
        osc.start(now + i * 0.25);
        osc.stop(now + i * 0.25 + 0.26);
      });

      // fade out master after melody
      master.gain.exponentialRampToValueAtTime(0.0001, now + notes.length * 0.25 + 0.5);
    } catch (e) {
      // ignore audio errors
    }
  }, []);

  // Try to play a user-provided file at /yes-music.mp3, fallback to synth
  const playMusic = useCallback(() => {
    try {
      if (!audioFileRef.current) {
        audioFileRef.current = new Audio("/yes-music.mp3");
        audioFileRef.current.preload = "auto";
        audioFileRef.current.volume = 0.85;
      }
      // reset to start
      audioFileRef.current.currentTime = 0;
      audioFileRef.current.play().catch(() => {
        playSynth();
      });
    } catch (e) {
      playSynth();
    }
  }, [playSynth]);

  const handleYes = useCallback(() => {
    setAccepted(true);
    // Play short music on accept (user gesture)
    playMusic();

    // Fire heart-shaped confetti
    const duration = 4000;
    const end = Date.now() + duration;
    const colors = ["#FF6B9D", "#FFB3C6", "#FF1744", "#ff69b4", "#e91e63"];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
        shapes: [heartShape],
        scalar: 1.5,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
        shapes: [heartShape],
        scalar: 1.5,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();

    // Show letter after a brief delay
    setTimeout(() => setShowLetter(true), 1200);
  }, []);

  const handleNoEvade = useCallback(() => {
    setNoAttempts((prev) => prev + 1);
  }, []);

  // Yes button grows 5% each No attempt
  const yesScale = 1 + noAttempts * 0.05;
  const yesShouldPulse = noAttempts >= 5;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-8">
      <FloatingHearts />

      {/* ASK UI — fades out on accept */}
      <div
        className={`relative z-10 flex max-w-lg flex-col items-center gap-6 text-center transition-all duration-700 ${
          accepted ? "pointer-events-none scale-95 opacity-0" : "opacity-100"
        }`}
        style={{ display: accepted && showLetter ? "none" : undefined }}
      >
        <h1
          className="animate-fade-in-up font-heading text-5xl font-bold text-primary sm:text-6xl md:text-7xl"
          style={{ animationDelay: "0.1s" }}
        >
          Will you be my Valentine, Joyeeta?
        </h1>

        <p
          className="animate-fade-in-up font-heading text-2xl text-secondary-foreground opacity-0"
          style={{ animationDelay: "0.4s" }}
        >
          — Gourab 💌
        </p>

        <div
          className="animate-fade-in-up overflow-hidden rounded-2xl shadow-xl opacity-0"
          style={{ animationDelay: "0.6s" }}
        >
          <img
            src={ASKING_GIF}
            alt="Please say yes!"
            className="h-auto w-72 animate-float object-cover sm:w-80"
          />
        </div>

        {/* Playful escalating message */}
        {noAttempts > 0 && (
          <p className="animate-bounce-gentle font-body text-lg font-medium text-primary">
            {noAttempts < 3
              ? "Nice try! 😏"
              : noAttempts < 6
                ? "The button is shy! 🙈"
                : noAttempts < 9
                  ? "Give up yet? 💕"
                  : "Just click Yes already! 😘"}
          </p>
        )}

        {/* Buttons */}
        <div
          className="animate-fade-in-up flex items-center gap-6 opacity-0"
          style={{ animationDelay: "0.9s" }}
        >
          <button
            ref={yesButtonRef}
            onClick={handleYes}
            className={`rounded-full bg-primary px-10 py-4 font-body text-lg font-bold text-primary-foreground shadow-lg transition-all duration-300 hover:shadow-2xl active:scale-95 ${
              yesShouldPulse ? "animate-heartbeat" : "animate-bounce-gentle"
            }`}
            style={{
              transform: `scale(${yesScale})`,
            }}
          >
            Yes! 💕
          </button>

          <EvasiveButton attempts={noAttempts} onEvade={handleNoEvade} />
        </div>
      </div>

      {/* SUCCESS UI — love letter + date ticket */}
      {showLetter && (
        <div className="relative z-10 flex max-w-3xl flex-col items-center gap-4 px-4 text-center">
          <p className="animate-heartbeat text-6xl">💖</p>
          <h2 className="animate-fade-in-up font-heading text-4xl font-bold text-primary sm:text-5xl">
            Yay! I knew it!
          </h2>

          {/* Love Letter */}
          <div
            className="animate-fade-in-up mt-4 w-full rounded-2xl border border-border bg-card/60 p-6 text-left shadow-2xl backdrop-blur-sm opacity-0 sm:p-8"
            style={{ animationDelay: "0.5s" }}
          >
            <p className="mb-4 font-heading text-2xl text-primary">
              A Letter For You 💌
            </p>
            <div className="font-body text-sm leading-relaxed text-foreground sm:text-base whitespace-pre-line">
              <TypewriterText text={LOVE_LETTER} speed={30} delay={1000} />
            </div>
          </div>

          {/* Date Ticket */}
          <DateTicket />
        </div>
      )}
    </div>
  );
};

export default Index;
