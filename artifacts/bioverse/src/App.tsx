import React, { useEffect } from 'react';
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence } from "framer-motion";
import NotFound from "@/pages/not-found";
import BiologyUniverse from "./pages/BiologyUniverse";
import CellZone from "./pages/CellZone";
import DNAZone from "./pages/DNAZone";
import BodyZone from "./pages/BodyZone";
import EcosystemZone from "./pages/EcosystemZone";
import EvolutionZone from "./pages/EvolutionZone";
import MicrobiologyZone from "./pages/MicrobiologyZone";
import BotanyZone from "./pages/BotanyZone";
import HumanBodyZone from "./pages/HumanBodyZone";
import SearchPage from "./pages/SearchPage";
import QuizPage from "./pages/QuizPage";

const queryClient = new QueryClient();

function ThemeInit() {
  useEffect(() => {
    const stored = localStorage.getItem('bioverse-theme') ?? 'dark';
    const root = document.documentElement;
    root.classList.add(stored);
    root.classList.remove(stored === 'dark' ? 'light' : 'dark');
  }, []);
  return null;
}

function Router() {
  return (
    <AnimatePresence mode="wait">
      <Switch>
        <Route path="/" component={BiologyUniverse} />
        <Route path="/zone/cell" component={CellZone} />
        <Route path="/zone/dna" component={DNAZone} />
        <Route path="/zone/body" component={BodyZone} />
        <Route path="/zone/ecosystem" component={EcosystemZone} />
        <Route path="/zone/evolution" component={EvolutionZone} />
        <Route path="/zone/microbiology" component={MicrobiologyZone} />
        <Route path="/zone/botany" component={BotanyZone} />
        <Route path="/zone/human3d" component={HumanBodyZone} />
        <Route path="/search" component={SearchPage} />
        <Route path="/quiz/:topicId" component={QuizPage} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeInit />
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
