const DateTicket = () => {
  return (
    <div className="animate-fade-in-up mx-auto mt-6 w-full max-w-md opacity-0" style={{ animationDelay: "3s" }}>
      <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-primary/30 bg-card/80 p-6 shadow-xl backdrop-blur-sm">
        {/* Ticket notches */}
        <div className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-background" />
        <div className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-background" />

        <div className="mb-3 text-center">
          <p className="font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            🎟️ Admit One 🎟️
          </p>
          <h3 className="font-heading text-3xl font-bold text-primary">
            Valentine's Date
          </h3>
        </div>

        <div className="my-4 border-t border-dashed border-primary/20" />

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              To
            </p>
            <p className="font-heading text-xl text-foreground">Joyeeta 💖</p>
          </div>
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              From
            </p>
            <p className="font-heading text-xl text-foreground">Gourab 💌</p>
          </div>
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Event
            </p>
            <p className="font-body font-medium text-foreground">
              Valentine's Day 2026
            </p>
          </div>
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Time
            </p>
            <p className="font-body font-medium text-foreground">10:00 AM ✨</p>
          </div>
        </div>

        <div className="my-4 border-t border-dashed border-primary/20" />

        <div className="text-center">
          <p className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Location
          </p>
          <p className="font-heading text-lg text-primary">
            Our Secret Spot 🌹
          </p>
        </div>
      </div>
    </div>
  );
};

export default DateTicket;
