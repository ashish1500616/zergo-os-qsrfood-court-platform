import Marquee from "react-fast-marquee";

const partners = [
  "Food Courts",
  "QSR Chains",
  "Cloud Kitchens",
  "Café Groups",
  "Stadium Concessions",
  "Airport Dining",
  "University Halls",
  "Mall Food Courts",
];

export default function LogoMarquee() {
  return (
    <section
      aria-label="Trusted by restaurant operators"
      className="border-y border-border/60 bg-muted/30 py-6"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl mb-4">
        <p className="text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Built for modern food service operators
        </p>
      </div>
      <Marquee gradient={false} speed={32} pauseOnHover>
        {partners.map((name) => (
          <span
            key={name}
            className="mx-8 sm:mx-12 text-sm font-semibold text-muted-foreground/70 whitespace-nowrap"
          >
            {name}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
