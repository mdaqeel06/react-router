import { Link, NavLink, useLocation } from "react-router";

type Route = "Home" | "About" | "Contact";

type NavItem = {
  label: Route;
  link: string;
};

const routes: NavItem[] = [
  { label: "Home", link: "/" },
  { label: "About", link: "/about" },
  { label: "Contact", link: "/contact" },
];

export default function Navbar() {
  //   const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200 shadow-sm">
      <div className="max-w-4xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Brand */}
        <span className="text-xl font-black tracking-tight text-stone-900 select-none">
          altercodes<span className="text-amber-400">.</span>
        </span>

        {/* Nav Links */}
        <ul className="flex gap-1">
          {routes.map((route) => {
            // const isActive = location.pathname === route.link;
            return (
              <li key={route.label}>
                <NavLink
                  to={route.link}
                  className={({
                    isActive,
                  }) => `relative px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200
                      ${
                        isActive
                          ? "text-stone-900 bg-amber-50"
                          : "text-stone-500 hover:text-stone-800 hover:bg-stone-100"
                      }`}
                >
                  {({ isActive }) => (
                    <>
                      {route.label}
                      {isActive ? (
                        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-amber-400 rounded-full" />
                      ) : null}
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
