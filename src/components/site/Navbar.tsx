import Link from "next/link";
import { Face } from "@/components/brand/Face";
import { LocaleSwitcher } from "@/components/site/LocaleSwitcher";
import { MobileMenu } from "@/components/site/MobileMenu";
import type { SiteContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

/**
 * The nav is the top row of the board: a mark tile, a links tile, an action
 * tile. It shares the page's frame exactly, so its left edge is the same
 * line as every section below it.
 *
 * The five links do not fit beside the mark on a tablet, so the inline nav
 * belongs to the desktop board; a tablet takes the same menu button a phone
 * takes.
 */
export function Navbar({
  locale,
  nav,
}: {
  locale: Locale;
  nav: SiteContent["nav"];
}) {
  const links = nav.links.filter((link) => link.href !== "/");

  return (
    <header className="pt-3 lg:pt-6">
      <div className="board mx-auto w-full max-w-[88rem] px-4">
        <div className="col-span-7 flex items-center gap-2 rounded-lg bg-pure-black px-3 py-1 md:col-span-4 lg:col-span-2">
          <Face className="h-4 w-auto" />
          <Link
            href="/"
            className="font-display text-body font-extrabold tracking-tight text-soft-white"
          >
            PRUCOPHIN
          </Link>
        </div>

        <nav className="hidden items-center justify-center gap-6 rounded-lg bg-deep-black px-3 py-1 lg:col-span-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-small text-silver transition-colors hover:text-soft-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="col-span-5 flex items-center justify-end gap-2 rounded-lg bg-pure-black px-3 py-1 md:col-span-8 lg:col-span-3">
          <div className="hidden md:block">
            <LocaleSwitcher locale={locale} />
          </div>
          <Link
            href={nav.cta.href}
            className="hidden whitespace-nowrap rounded-lg bg-innovation-orange px-3 py-1 text-small font-semibold text-pure-black transition-colors hover:bg-flame-red md:inline-flex"
          >
            {nav.cta.label}
          </Link>
          <MobileMenu
            links={links}
            action={nav.cta}
            labels={{ open: nav.openMenu, close: nav.closeMenu }}
          />
        </div>
      </div>
    </header>
  );
}
