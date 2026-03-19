import { restaurant } from "@/data/restaurant";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-muted">
          <div className="flex items-center gap-2">
            <span className="font-display font-semibold text-text-primary">
              {restaurant.name}
            </span>
            <span>·</span>
            <span>{restaurant.tagline}</span>
          </div>

          <div className="flex items-center gap-4">
            <span>
              © {year} {restaurant.name}
            </span>
            <span>·</span>
            <a
              href="https://veltio.cz"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              Vytvořil Veltio.cz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
