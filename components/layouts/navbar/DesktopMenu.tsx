import NavItem from "./NavItem";
import { navigation } from "@/data/navigation";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

export default function DesktopMenu() {
  return (
    <div className="hidden lg:flex flex-1 items-center justify-between ml-12">
      {/* Menu Tengah */}
      <nav
        className="
          flex items-center justify-center
          gap-8 mx-auto
        "
      >
        {navigation.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
      </nav>

      {/* Language Switcher */}
      <div className="flex items-center shrink-0 pr-2">
        <LanguageSwitcher />
      </div>
    </div>
  );
}
