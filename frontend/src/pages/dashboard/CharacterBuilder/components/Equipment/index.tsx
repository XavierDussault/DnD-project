import Loading from "@/components/Loading";
import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import InventoryFormProvider from "@/pages/dashboard/FormProviders/InventoryFormProvider";
import { useTranslation } from "react-i18next";
import AddInventoryItemsSection from "./AddInventoryItemsSection";
import CurrencySection from "./CurrencySection";
import CurrentInventorySection from "./CurrentInventorySection";
import OtherPossessionsSection from "./OtherPossessionsSection";
import StartingEquipmentSection from "./StartingEquipmentSection";

function Main() {
  const { characterId } = useRouteData();
  const { t, i18n } = useTranslation("characterBuilder");
  const lang = i18n.language;

  const { character, isPending, error } = useCharacter(characterId);
  const {
    inventory,
    isPending: inventoryPending,
    error: inventoryError,
  } = useInventory(character?.inventoryId);


  if (error || inventoryError) {
    throw error || inventoryError;
  }

  const EQUIPMENT_PAGE_TEXT = t("equipment", {
    returnObjects: true,
  }) as BuilderEquipmentText;

  if (isPending || inventoryPending) {
    return <Loading />;
  }

  return (
    <div>
      {character && (
        <div>
          <div className="mb-2.5 text-center text-2xl md:text-left">
            {EQUIPMENT_PAGE_TEXT.title}
          </div>
          <InventoryFormProvider inventory={inventory}>
            <div className="flex flex-col gap-2">
              <StartingEquipmentSection
                character={character}
                inventory={inventory}
                sectionText={EQUIPMENT_PAGE_TEXT.startingEquipment}
                lang={lang}
              />
              <CurrentInventorySection
                character={character}
                inventory={inventory}
                sectionText={EQUIPMENT_PAGE_TEXT.currentInventory}
                lang={lang}
              />
              <OtherPossessionsSection
                inventory={inventory}
                sectionText={EQUIPMENT_PAGE_TEXT.otherPossessions}
              />
              <AddInventoryItemsSection
                character={character}
                sectionText={EQUIPMENT_PAGE_TEXT.addItems}
                lang={lang}
              />
              <CurrencySection
                inventory={inventory}
                sectionText={EQUIPMENT_PAGE_TEXT.currency}
              />
            </div>
          </InventoryFormProvider>
        </div>
      )}
    </div>
  );
}

export default Main;
