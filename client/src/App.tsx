import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Racing from "@/pages/racing";
import DogsPage from "@/pages/dogs";
import Questionnaire from "@/pages/questionnaire";
import Sports from "@/pages/sports";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/racing" component={Racing} />
      <Route path="/sports" component={Sports} />
      <Route path="/dogs" component={DogsPage} />
      <Route path="/questionnaire" component={Questionnaire} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
