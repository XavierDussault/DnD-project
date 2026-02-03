import Loading from "@/components/Loading";
import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import { useTranslation } from "react-i18next";
import CurrencySection from "./CurrencySection";

function Main() {
  const { characterId } = useRouteData();
  const { t } = useTranslation("characterBuilder");

  const { character, isPending, error } = useCharacter(characterId);

  if (error) {
    throw error;
  }

  const EQUIPMENT_PAGE_TEXT = t("equipment", {
    returnObjects: true,
  }) as BuilderEquipmentText;

  if (isPending) {
    return <Loading />;
  }

  return (
    <div>
      {character && (
        <div>
          <div className="mb-2.5 text-center text-2xl md:text-left">
            {EQUIPMENT_PAGE_TEXT.title}
          </div>
          <div className="flex flex-col">
          {/* <StartingEquipmentSection />
          <CurrentInventorySection />
          <OtherPossessionsSection />
          <AddInventoryItemsSection /> */}
          <CurrencySection character={character} sectiontext={EQUIPMENT_PAGE_TEXT.currency} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Main;
