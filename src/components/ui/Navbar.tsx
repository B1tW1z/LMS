import { Link, useLocation } from "react-router-dom";
import { QrCode, Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

const links = [
  { to: "/", label: "Home" },
  { to: "/qr/generate", label: "Generate QR" },
  { to: "/attendance/live", label: "Live" },
  { to: "/attendance/history", label: "History" },
  { to: "/attendance/analytics", label: "Analytics" },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = saved ? saved === 'dark' : prefersDark;
    setIsDark(dark);
    document.documentElement.classList.toggle('dark', dark);
  }, []);

  const toggleTheme = (value: boolean) => {
    setIsDark(value);
    document.documentElement.classList.toggle('dark', value);
    localStorage.setItem('theme', value ? 'dark' : 'light');
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      <div className="mx-auto max-w-6xl px-4 pt-4">
        <div className="flex items-center justify-between rounded-xl border border-white/20 bg-white/70 backdrop-blur-md px-4 py-2 shadow-soft dark:bg-black/40">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary shadow-soft">
              <QrCode className="h-5 w-5 text-white" />
            </div>
            <span className="text-sm font-semibold tracking-tight text-foreground">ACMS</span>
          </Link>
          <nav className="hidden gap-1 md:flex">
            {links.map(l => (
              <Link key={l.to} to={l.to}>
                <Button variant={pathname === l.to ? "default" : "ghost"} className={pathname === l.to ? "bg-gradient-primary text-white" : "hover:bg-foreground/5"}>
                  {l.label}
                </Button>
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 md:flex">
              <Sun className={`h-4 w-4 ${isDark ? 'opacity-60' : ''}`} />
              <Switch checked={isDark} onCheckedChange={toggleTheme} className="data-[state=checked]:bg-primary" />
              <Moon className={`h-4 w-4 ${!isDark ? 'opacity-60' : ''}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;


