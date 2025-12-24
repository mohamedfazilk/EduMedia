import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import MobileShell from "@/components/layout/MobileShell";

import Splash from "@/pages/Splash";
import Home from "@/pages/Home";
import SpotDetail from "@/pages/SpotDetail";
import Search from "@/pages/Search";
import Profile from "@/pages/Profile";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Splash} />
      <Route path="/home" component={Home} />
      <Route path="/search" component={Search} />
      <Route path="/saved" component={Search} /> {/* Reuse search for now as saved list mockup */}
      <Route path="/profile" component={Profile} />
      <Route path="/spot/:id" component={SpotDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MobileShell>
        <Router />
      </MobileShell>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
