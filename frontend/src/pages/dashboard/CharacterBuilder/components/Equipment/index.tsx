import { FormProvider } from "@/components/Base/Form";
import Loading from "@/components/Loading";
import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Inventory } from "~dtos/dto/inventory";
import AddInventoryItemsSection from "./AddInventoryItemsSection";
import CurrencySection from "./CurrencySection";
import CurrentInventorySection from "./CurrentInventorySection";
import OtherPossessionsSection from "./OtherPossessionsSection";
import StartingEquipmentSection from "./StartingEquipmentSection";

export enum EquipmentSectionIds {
  CURRENT_INVENTORY = "currentInventory",
  ADD_ITEMS = "addItems",
}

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

  const formProps = useForm<Inventory>({
    values: inventory
      ? {
          ...inventory,
        }
      : {
          id: "",
          items: [],
          currency: { CP: 0, SP: 0, EP: 0, GP: 0, PP: 0 },
          possessions: "",
        },
  });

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
          <FormProvider props={formProps}>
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
          </FormProvider>
        </div>
      )}
    </div>
  );
}

export default Main;
