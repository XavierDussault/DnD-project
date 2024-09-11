import { useTranslation } from "react-i18next";
import { useRequireAuth } from "@/hooks/auth/useRequireAuth";

function Welcome() {
  const { user } = useRequireAuth();
  const { t } = useTranslation("onboarding", { keyPrefix: "welcome" });

  return (
    <div className="flex h-full items-center justify-center bg-cover bg-center">
      <div className="absolute inset-0 bg-black opacity-50" />
      <div className="relative z-10 p-5">
        <h2 className="mb-4 text-center text-3xl font-bold text-white">
          {t("message")}
        </h2>
        <h3 className="mb-2 text-center text-2xl font-bold italic text-secondary">
          {t("hello")}, {user?.displayName}
        </h3>
        <p className="text-center text-xl text-white">{t("description")}</p>
      </div>
    </div>
  );
}

export default Welcome;
