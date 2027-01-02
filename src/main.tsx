import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { preloadRoute } from './lib/routes';
import './index.css';

const root = document.getElementById('root')!;

// Old links used hash routes (/#/tools/json); move them to clean paths
if (location.hash.startsWith('#/')) {
  history.replaceState(null, '', location.hash.slice(1));
  root.replaceChildren(); // the prerendered page is the home page, not the one asked for
}

// The prerendered page stays up until the route's code is here, then React replaces it in one frame:
// flushSync also runs the mount effects that fill a tool's fields before the browser paints
void Promise.resolve(preloadRoute(location.pathname)).then(() => {
  const app = createRoot(root);
  flushSync(() =>
    app.render(
      <StrictMode>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </StrictMode>,
    ),
  );
});
