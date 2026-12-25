import { GoogleOAuthProvider } from "@react-oauth/google";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CookiesProvider } from "react-cookie";
import { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import "./assets/css/app.css";
import Fallback from "./Fallback";
import Loading from "./components/Loading";
import Main from "./router";
import { store } from "./stores/store";
import { translatorReady } from "./utils/translator";

const queryClient = new QueryClient();

function renderApp() {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <GoogleOAuthProvider
      clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID as string}
    >
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <CookiesProvider>
            <ErrorBoundary FallbackComponent={Fallback}>
              <Provider store={store}>
                <Suspense fallback={<Loading />}>
                  <Main />
                </Suspense>
              </Provider>
            </ErrorBoundary>
          </CookiesProvider>
        </QueryClientProvider>
      </BrowserRouter>
    </GoogleOAuthProvider>,
  );
}

// Some helpers call i18next.t() outside of React, so the texts must be loaded
// before the first render.
translatorReady.then(renderApp, renderApp);
