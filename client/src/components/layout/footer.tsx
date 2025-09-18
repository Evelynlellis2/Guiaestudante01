import { Link } from "wouter";
import { GraduationCap, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  const programLinks = [
    { href: "/prouni", label: "PROUNI" },
    { href: "/sisu", label: "SISU" },
    { href: "/enem", label: "ENEM" },
    { href: "/fies", label: "FIES" },
    { href: "/provao-paulista", label: "Provão Paulista" },
  ];

  const legalLinks = [
    { href: "/privacidade", label: "Política de Privacidade" },
    { href: "/termos", label: "Termos de Uso" },
    { href: "/creditos", label: "Créditos" },
    { href: "/contato", label: "Contato" },
  ];

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="text-primary-foreground text-lg" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary">Guia Estudante</h3>
                <p className="text-sm text-muted-foreground">Portal do Ensino Superior</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-4" data-testid="text-footer-description">
              Democratizando o acesso à informação sobre programas de ingresso no ensino superior brasileiro.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-facebook" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-twitter" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-instagram" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-youtube" aria-label="YouTube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Programas</h4>
            <ul className="space-y-2">
              {programLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="border-border my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm mb-4 md:mb-0" data-testid="text-copyright">
            © 2024 Guia Estudante. Todos os direitos reservados.
          </p>
          <p className="text-muted-foreground text-sm" data-testid="text-credits">
            Desenvolvido com ❤️ para democratizar a educação brasileira
          </p>
        </div>
      </div>
    </footer>
  );
}
