import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";

function Main() {
  const { t } = useTranslation("characters");
  const navigate = useNavigate();
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-10">
      <div className="col-span-12">
        <div className="flex flex-col gap-y-3 md:h-10 md:flex-row md:items-center">
          <div className="text-base font-medium group-[.mode--light]:text-white">
            {t("pageTitle")}
          </div>
          <div className="flex flex-col gap-x-3 gap-y-2 sm:flex-row md:ml-auto">
            <Button
              variant="primary"
              onClick={() => {
                navigate("builder/home-manage", { relative: "route" });
              }}
              className="group-[.mode--light]:!border-transparent group-[.mode--light]:!bg-white/[0.12] group-[.mode--light]:!text-slate-200"
            >
              <Lucide icon="PenLine" className="mr-2 size-4 stroke-[1.3]" />
              {t("actions.createCharacter")}
            </Button>
          </div>
        </div>
        <div className="mt-3.5 flex flex-col gap-8">Test</div>
      </div>
    </div>
  );
}

export default Main;
