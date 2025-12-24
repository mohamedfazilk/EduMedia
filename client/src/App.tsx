import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import MobileShell from "@/components/layout/MobileShell";

import Splash from "@/pages/Splash";
import Home from "@/pages/Home";
import Courses from "@/pages/Courses";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/courses" component={Courses} />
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
