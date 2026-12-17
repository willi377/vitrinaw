import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

function Router() {
  return <Switch>
    <Route path="/" component={Home} />
    <Route path="/promociones" component={Home} />
    <Route path="/categorias" component={Home} />
    <Route path="/tienda" component={Home} />
    <Route path="/producto/:id" component={Home} />
    <Route path="/guardados" component={Home} />
    <Route path="/mensajes" component={Home} />
    <Route path="/cuenta" component={Home} />
    <Route path="/admin" component={Home} />
    <Route path="/admin/productos" component={Home} />
    <Route path="/admin/promociones" component={Home} />
    <Route path="/admin/mensajes" component={Home} />
    <Route path="/admin/ventas" component={Home} />
    <Route path="/admin/ajustes" component={Home} />
    <Route path="/404" component={NotFound} />
    <Route component={NotFound} />
  </Switch>;
}

export default function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><Router /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
