import Loading from "@/components/Loading";
import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import { useTranslation } from "react-i18next";
import CurrencySection from "./CurrencySection";
import OtherPossessionsSection from "./OtherPossessionsSection";
import CurrentInventorySection from "./CurrentInventorySection";
import AddInventoryItemsSection from "./AddInventoryItemsSection";
import StartingEquipmentSection from "./StartingEquipmentSection";

export enum EquipmentSectionIds {
  CURRENT_INVENTORY = "currentInventory",
  ADD_ITEMS = "addItems",
}

function Main() {
  const { characterId } = useRouteData();
  const { t,i18n } = useTranslation("characterBuilder");
  const lang = i18n.language;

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
          <div className="flex flex-col gap-2">
          <StartingEquipmentSection character={character} sectionText={EQUIPMENT_PAGE_TEXT.startingEquipment} lang={lang} />
          <CurrentInventorySection character={character} sectionText={EQUIPMENT_PAGE_TEXT.currentInventory} lang={lang} />
          <OtherPossessionsSection character={character} sectionText={EQUIPMENT_PAGE_TEXT.otherPossessions} />
          <AddInventoryItemsSection character={character} sectionText={EQUIPMENT_PAGE_TEXT.addItems} lang={lang} />
          <CurrencySection character={character} sectionText={EQUIPMENT_PAGE_TEXT.currency} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Main;
