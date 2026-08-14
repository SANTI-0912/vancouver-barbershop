import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { syncAuthTokenFromUrl } from "@/lib/api";

// The build keeps a prerendered home shell for crawlers. Clear that shell before
// mounting the client app so BrowserRouter never hydrates a route with a
// different location and produces a React mismatch warning.
const rootEl = document.getElementById("root")!;

async function bootstrap() {
  await syncAuthTokenFromUrl();
  if (rootEl.hasChildNodes()) rootEl.innerHTML = "";
  createRoot(rootEl).render(<App />);
}

void bootstrap();
