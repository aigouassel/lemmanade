import "@lemmanade/ui/styles.css";

import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "./App.tsx";
import { createQueryClient } from "./data/queryClient.ts";

const root = document.getElementById("root");
if (!root) throw new Error("#root not found in index.html");

// One cache for the whole app (data/keys.ts lists what it holds).
const queryClient = createQueryClient();

createRoot(root).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
