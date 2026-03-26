"use client";

interface HeaderProps {
  view: "home" | "create" | "saved";
  onNavigate: (view: "home" | "create" | "saved") => void;
  onLogoClick: () => void;
}

export default function Header({ view, onNavigate, onLogoClick }: HeaderProps) {
  return (
    <header className="border-b border-border bg-card-bg/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={onLogoClick}
          className="font-display text-2xl font-bold tracking-tight text-foreground hover:text-accent transition-colors"
        >
          Create<span className="text-accent">A</span>flow
        </button>

        <nav className="flex gap-1">
          <button
            onClick={() => onNavigate("home")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              view === "home"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground hover:bg-black/5"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate("create")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              view === "create"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground hover:bg-black/5"
            }`}
          >
            Create Flow
          </button>
          <button
            onClick={() => onNavigate("saved")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              view === "saved"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground hover:bg-black/5"
            }`}
          >
            Saved Flows
          </button>
        </nav>
      </div>
    </header>
  );
}
