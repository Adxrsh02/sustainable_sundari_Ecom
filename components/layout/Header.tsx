import { HeaderActions } from "./HeaderActions";
import { HeaderScrollState } from "./HeaderScrollState";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { Wordmark } from "./Wordmark";

/**
 * Sticky header. One DOM for both layouts:
 *  - < xl: h-16, hamburger | centred wordmark | search, wishlist, cart
 *  - >= xl: h-20, wordmark + "by Sayra" | nav | search, account, wishlist, cart
 */
export function Header() {
  return (
    <header
      id="site-header"
      className="sticky top-0 z-40 w-full border-b border-rose-hairline bg-ivory-white transition-shadow duration-200 ease-out data-[scrolled=true]:shadow-header"
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3 xl:h-20 xl:gap-8 xl:px-12">
        <MobileMenu />
        <Wordmark />
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 xl:flex">
          <NavLinks variant="desktop" />
        </nav>
        <HeaderActions />
      </div>
      <HeaderScrollState />
    </header>
  );
}
