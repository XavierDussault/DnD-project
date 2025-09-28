import { useTranslation } from "react-i18next";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import Loading from "@/components/Loading";
import useMyCharacters from "./hooks/useMyCharacters";
import CharacterTableList from "./components/CharacterTableList";
import CharacterAttributesText from "@/locales/interfaces/Character/CharacterAttributesText";
import { MAX_CHARACTERS } from "~dtos/constants/common-constants";

function Main() {
  const { t } = useTranslation("characters");
  const { characters, create, isPending } = useMyCharacters();
  const numberOfCharacters = characters?.length ?? 0;

  if (isPending) {
    return <Loading />;
  }

  const ATTRIBUTE_TEXT = t("attributes", {
    returnObjects: true,
  }) as CharacterAttributesText;

  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-10">
      <div className="col-span-12">
        <div className="flex flex-row gap-2 text-xl font-bold group-[.mode--light]:text-white">
          {t("pageTitle")}
        </div>

        <div className="flex flex-col gap-y-3 md:h-10 sm:flex-row md:items-center">
          <div className="flex flex-row gap-2 text-base font-bold group-[.mode--light]:text-white">
            <div>
              {`${t("slots")}: `}
              <span className="font-normal">{numberOfCharacters}</span>
              {" / "}
              <span className="font-normal">{MAX_CHARACTERS}</span>
            </div>
          </div>
          <div className="flex flex-col gap-x-3 gap-y-2 sm:flex-row sm:ml-auto">
            <Button
              variant="primary"
              onClick={() => {
                create();
              }}
              className="group-[.mode--light]:!border-transparent group-[.mode--light]:!bg-white/[0.12] group-[.mode--light]:hover:!bg-black/[0.10] group-[.mode--light]:!text-slate-200"
            >
              <Lucide icon="PenLine" className="mr-2 size-4 stroke-[1.3]" />
              {t("actions.createCharacter")}
            </Button>
          </div>
        </div>
        <div className="mt-3.5 flex flex-col gap-8">
          <CharacterTableList
            characters={characters}
            text={ATTRIBUTE_TEXT}
          ></CharacterTableList>
        </div>
      </div>
    </div>
  );
}

export default Main;
