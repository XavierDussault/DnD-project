import { GoogleOAuthProvider } from "@react-oauth/google";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CookiesProvider } from "react-cookie";
import ReactDOM from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import "./assets/css/app.css";
import Fallback from "./Fallback";
import Main from "./router";
import { store } from "./stores/store";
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
              <Main />
            </Provider>
          </ErrorBoundary>
        </CookiesProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </GoogleOAuthProvider>,
);
