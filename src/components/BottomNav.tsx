import { Link, useLocation } from "react-router-dom";
import { lienActif } from "@/lib/nav";
import { Home, GraduationCap, Users, BookOpen, Mail } from "lucide-react";

const tabs = [
  { to: "/",          label: "Accueil",   Icon: Home           },
  { to: "/education", label: "Éducation", Icon: GraduationCap  },
  { to: "/club",      label: "Club",      Icon: Users          },
  { to: "/blog",      label: "Blog",      Icon: BookOpen       },
  { to: "/contact",   label: "Contact",   Icon: Mail           },
];

const BottomNav = () => {
  const { pathname } = useLocation();

  const isActive = (to: string) => lienActif(pathname, to, true);

  return (
    <>
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 md:hidden [html[data-menu=ouvert]_&]:hidden
          bg-background/80 backdrop-blur-2xl backdrop-saturate-150 border-t border-foreground/10
          shadow-[0_-12px_40px_-12px_hsl(var(--mn-ink)/0.9)] flex items-stretch"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        aria-label="Navigation mobile"
      >
        {tabs.map(({ to, label, Icon }) => {
          const active = isActive(to);
          return (
            <Link
              key={to}
              to={to}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 min-h-[56px] min-w-11
                transition-all duration-200 active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-turquoise
                ${active ? "text-turquoise" : "text-foreground/65 hover:text-foreground"}`}
              aria-current={active ? "page" : undefined}
            >
              <div className={`relative flex items-center justify-center w-10 h-6 rounded-lg transition-colors duration-200
                ${active ? "bg-turquoise/15" : ""}`}>
                {active && <span aria-hidden="true" className="absolute -top-2 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-turquoise shadow-[0_0_12px_hsl(var(--mn-turquoise))]" />}
                <Icon className={`h-5 w-5 ${active ? "stroke-[2.2]" : "stroke-[1.6]"}`} />
              </div>
              <span className={`text-sm font-medium ${active ? "font-semibold" : ""}`}>
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
};

export default BottomNav;
