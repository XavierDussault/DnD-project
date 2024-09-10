import ReactDOM from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";
import { CookiesProvider } from "react-cookie";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { GoogleOAuthProvider } from "@react-oauth/google";
import Fallback from "./Fallback";
import { store } from "./stores/store";
import Router from "./router";
import "./assets/css/app.css";
import "./utils/translator";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <GoogleOAuthProvider
    clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID as string}
  >
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <CookiesProvider>
          <ErrorBoundary FallbackComponent={Fallback}>
            <Provider store={store}>
              <Router />
            </Provider>
          </ErrorBoundary>
        </CookiesProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </GoogleOAuthProvider>
);
