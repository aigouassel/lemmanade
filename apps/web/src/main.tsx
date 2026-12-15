import "@terramath/ui/styles.css";

import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "./App.tsx";
import { CurrentUserProvider } from "./auth/CurrentUserProvider.tsx";
import { createQueryClient } from "@terramath/sdk/cache";

const root = document.getElementById("root");
if (!root) throw new Error("#root not found in index.html");

// One cache for the whole app (data/keys.ts lists what it holds).
const queryClient = createQueryClient();

createRoot(root).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <CurrentUserProvider>
          <App />
        </CurrentUserProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
