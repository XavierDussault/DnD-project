import { FallbackProps } from "react-error-boundary";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import { Toaster } from "react-hot-toast";
import Button from "./components/Base/Button";
import { ErrorContext } from "./types/ErrorContext";
import { useErrorBoundary } from "./hooks/useErrorBoundary";

interface Props extends FallbackProps {
  readonly error: ErrorContext;
}

function Fallback({ error: context }: Props) {
  const { t } = useTranslation("errors");
  const navigate = useNavigate();
  const location = useLocation();
  const { resetBoundary } = useErrorBoundary();

  const errorLocation = useRef(location.pathname);
  useEffect(() => {
    if (location.pathname !== errorLocation.current) {
      resetBoundary();
    }
  }, [location.pathname]);
  const errorKey = context.error ?? "unexpected";
  const defaultHandler = () => {
    navigate("/", {
      state: { from: location },
      replace: true,
    });
  };

  return (
    <div className="container mx-auto flex h-screen flex-col items-center justify-center space-y-4">
      <h1 className="text-center text-3xl font-bold">
        {t(`${errorKey}.title`)}
      </h1>
      <h3 className="text-center text-xl">
        {t(`${errorKey}.message`, { defaultValue: t(`expected.message`) })}
      </h3>
      <Button
        onClick={() => {
          context.actionHandler !== undefined
            ? context.actionHandler()
            : defaultHandler();
          resetBoundary();
        }}
        variant="primary"
        size="lg"
      >
        {t(`${errorKey}.actionLabel`, {
          defaultValue: t(`expected.actionLabel`),
        })}
      </Button>
      <Toaster />
    </div>
  );
}

export default Fallback;
