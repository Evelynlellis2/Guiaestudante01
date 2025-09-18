import { useState } from "react";
import { Link, useLocation } from "wouter";
import { GraduationCap, Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => location === path;

  const programLinks = [
    { href: "/prouni", label: "PROUNI" },
    { href: "/sisu", label: "SISU" },
    { href: "/enem", label: "ENEM" },
    { href: "/fies", label: "FIES" },
    { href: "/provao-paulista", label: "Provão Paulista" },
  ];

  const mainLinks = [
    { href: "/", label: "Home" },
    { href: "/sobre", label: "Sobre" },
    { href: "/acessibilidade", label: "Acessibilidade" },
  ];

  return (
    <nav className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="link-home-logo">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="text-primary-foreground text-lg" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">Guia Estudante</h1>
              <p className="text-xs text-muted-foreground">Portal do Ensino Superior</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-primary ${
                  isActive(link.href) ? "text-primary font-semibold" : "text-foreground"
                }`}
                data-testid={`link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Programs Dropdown */}
            <div className="dropdown relative group">
              <button className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors" data-testid="button-programs-dropdown">
                <span>Programas</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              <div className="dropdown-content absolute top-full left-0 bg-card border border-border rounded-lg shadow-lg py-2 w-48">
                {programLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2 text-sm hover:bg-accent transition-colors"
                    data-testid={`link-program-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden" data-testid="button-mobile-menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex flex-col space-y-4 mt-8">
                {mainLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`transition-colors hover:text-primary ${
                      isActive(link.href) ? "text-primary font-semibold" : "text-foreground"
                    }`}
                    onClick={() => setMobileOpen(false)}
                    data-testid={`mobile-link-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="border-t border-border pt-4">
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Programas</p>
                  <div className="flex flex-col space-y-2 ml-4">
                    {programLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-foreground hover:text-primary transition-colors"
                        onClick={() => setMobileOpen(false)}
                        data-testid={`mobile-link-program-${link.label.toLowerCase().replace(' ', '-')}`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
