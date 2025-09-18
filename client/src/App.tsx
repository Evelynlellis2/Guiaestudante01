import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AccessibilityProvider } from "@/hooks/use-accessibility";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import AccessibilityControls from "@/components/accessibility-controls";
import Chatbot from "@/components/chatbot";
import Home from "@/pages/home";
import Sobre from "@/pages/sobre";
import Acessibilidade from "@/pages/acessibilidade";
import Prouni from "@/pages/prouni";
import Sisu from "@/pages/sisu";
import Enem from "@/pages/enem";
import Fies from "@/pages/fies";
import ProvaoP from "@/pages/provao-paulista";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <AccessibilityControls />
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/sobre" component={Sobre} />
          <Route path="/acessibilidade" component={Acessibilidade} />
          <Route path="/prouni" component={Prouni} />
          <Route path="/sisu" component={Sisu} />
          <Route path="/enem" component={Enem} />
          <Route path="/fies" component={Fies} />
          <Route path="/provao-paulista" component={ProvaoP} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AccessibilityProvider>
          <Toaster />
          <Router />
        </AccessibilityProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
