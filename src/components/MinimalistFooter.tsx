import Link from "next/link";

const quickLinks = ["Home", "About Us", "Why PrimeTrust", "Contact"];
const featuredProjects = ["Aurelia Residences", "The Crestline", "Marina Pavilion", "Verde Heights"];

export default function MinimalistFooter() {
  return (
    <footer id="contact" className="bg-charcoal text-porcelain">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-14 px-6 py-16 sm:grid-cols-2 sm:gap-12 sm:py-20 lg:grid-cols-4 lg:gap-10 lg:px-10 lg:py-24">
        <div>
          <h3 className="font-[family:var(--font-logo)] text-3xl text-pearl">PrimeTrust</h3>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-porcelain/70">
            We deliver enduring addresses where architecture, trust, and long-term value meet in quiet sophistication.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-gold">Quick Links</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {quickLinks.map((item) => (
              <li key={item}>
                <Link href={`#${item.toLowerCase().replace(/\s+/g, "-")}`} className="luxury-link text-porcelain/80 hover:text-pearl">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-gold">Featured Projects</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {featuredProjects.map((project, idx) => (
              <li key={project}>
                <Link
                  href={idx % 2 === 0 ? "#projects-ongoing" : "#projects-upcoming"}
                  className="luxury-link text-porcelain/80 hover:text-pearl"
                >
                  {project}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-gold">Contact</h4>
          <div className="mt-5 space-y-3 text-sm text-porcelain/80">
            <p>8th Floor, Prime Tower, Dhaka</p>
            <p>+880 1700 000000</p>
            <p>hello@primetrust.properties</p>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <SocialLink href="#" label="LinkedIn">
              <path d="M4.98 3.5C4.98 4.88 3.86 6 2.49 6A2.5 2.5 0 1 1 2.49 1a2.5 2.5 0 0 1 2.49 2.5ZM.5 8h4v12h-4zM7.5 8h3.8v1.64h.05c.53-1 1.83-2.06 3.76-2.06 4.02 0 4.76 2.65 4.76 6.1V20h-4v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.15 1.45-2.15 2.94V20h-4z" />
            </SocialLink>
            <SocialLink href="#" label="Instagram">
              <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7Zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3Zm11 1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
            </SocialLink>
            <SocialLink href="#" label="Facebook">
              <path d="M13 3h3V0h-3c-3.31 0-6 2.69-6 6v3H4v4h3v11h4V13h4l1-4h-5V6c0-1.1.9-2 2-2Z" />
            </SocialLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

type SocialLinkProps = {
  href: string;
  label: string;
  children: React.ReactNode;
};

function SocialLink({ href, label, children }: SocialLinkProps) {
  return (
    <Link href={href} aria-label={label} className="group text-porcelain/80 transition-colors duration-300 hover:text-accent">
      <svg className="h-[18px] w-[18px] fill-current transition-transform duration-300 group-hover:-translate-y-0.5" viewBox="0 0 24 24">
        {children}
      </svg>
    </Link>
  );
}