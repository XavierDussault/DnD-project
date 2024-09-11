import { useTranslation } from "react-i18next";

function Main() {
  const { t } = useTranslation("characters");
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-10">
      <div className="col-span-12">
        <div className="flex flex-col gap-y-3 md:h-10 md:flex-row md:items-center">
          <div className="text-base font-medium group-[.mode--light]:text-white">
            {t("actions.createCharacter")}
          </div>
        </div>
        <div className="mt-3.5 flex flex-col gap-8">Test</div>
      </div>
    </div>
  );
}

export default Main;
