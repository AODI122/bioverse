import React from 'react';
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import BiologyUniverse from "./pages/BiologyUniverse";
import CellZone from "./pages/CellZone";
import DNAZone from "./pages/DNAZone";
import BodyZone from "./pages/BodyZone";
import EcosystemZone from "./pages/EcosystemZone";
import EvolutionZone from "./pages/EvolutionZone";
import { AnimatePresence } from "framer-motion";

const queryClient = new QueryClient();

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
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
