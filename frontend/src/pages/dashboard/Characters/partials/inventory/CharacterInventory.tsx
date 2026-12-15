import BigFrame from "@/assets/frame/BigFrame.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import { useMemo, useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import {
  CharacterEquipmentItem,
  getEquipmentName,
  getTotalWeight,
  groupItemsByContainer,
} from "../../../CharacterBuilder/components/Equipment/utils/equipmentUtils";
import useCharacterEncumbrance from "../../hooks/useCharacterEncumbrance";
import useCharacterEquippedItems from "../../hooks/useCharacterEquippedItems";
import { getEncumbranceTextKey } from "../../utils/encumbranceUtils";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import CurrencySlideoverContent from "../summary/slideovers/inventory/CurrencySlideoverContent";
import EncumbranceSlideoverContent from "../summary/slideovers/inventory/EncumbranceSlideoverContent";
import { useManageInventorySlideover } from "../summary/slideovers/inventory/useManageInventorySlideover";
import AttunementSection from "./attunement/AttunementSection";
import CharacterInventoryFilters from "./CharacterInventoryFilters";
import CharacterInventoryTabs from "./CharacterInventoryTabs";
import EquipmentSection from "./equipment/EquipmentSection";
import InventoryHeader from "./InventoryHeader";
import PossessionsSection from "./PossessionsSection";

interface Props {
  readonly character: Character;
  readonly inventory: Inventory;
  readonly text: CharacterInventoryText;
  readonly lang: string;
}

export default function CharacterInventory({
  character,
  inventory,
  text,
  lang,
}: Props) {
  const [selectedTab, setSelectedTab] = useState<string>("all");
  const [filteredItems, setFilteredItems] = useState<CharacterEquipmentItem[]>(
    [],
  );
  const { equippedItems, allInventoryItems } =
    useCharacterEquippedItems(character);

  const { isMediumSize } = useScreenSize();
  const encumbrance = useCharacterEncumbrance(character);
  const encumbranceLabel = text[getEncumbranceTextKey(encumbrance.level)];

  const containerGroups = useMemo(
    () => groupItemsByContainer(filteredItems),
    [filteredItems],
  );

  const isAllTab = selectedTab === "all";
  const selectedContainerId = selectedTab.startsWith("container-")
    ? selectedTab.slice("container-".length)
    : undefined;

  const showEquipmentSection = isAllTab || selectedContainerId !== undefined;
  const showAttunementSection = isAllTab || selectedTab === "attunement";
  const showPossessionsSection = isAllTab || selectedTab === "possessions";

  const visibleContainerGroups = selectedContainerId
    ? containerGroups.filter(({ id }) => id === selectedContainerId)
    : containerGroups;

  const openEncumbranceSlideover = useSlideoverManager(
    {
      title: text.encumbrance.title,
      content: (
        <EncumbranceSlideoverContent
          character={character}
          text={text.encumbrance}
        />
      ),
      deps: [character, text.encumbrance],
    },
    "encumbrance",
  );

  const openCurrencySlideover = useSlideoverManager(
    {
      title: text.manageCoins,
      content: (
        <CurrencySlideoverContent
          inventory={inventory}
          character={character}
          text={text}
          lang={lang}
        />
      ),
      deps: [character, text.encumbrance],
    },
    "currency",
  );

  const openManageInventorySlideover = useManageInventorySlideover(
    character,
    containerGroups,
    lang,
    text.slideover,
  );

  return (
    <div className="flex min-h-0 flex-col bg-transparent p-3 md:p-5 lg:p-0">
      {isMediumSize && (
        <div className="absolute inset-0 overflow-hidden">
          <BigFrame className="size-full" />
        </div>
      )}
      <div className="relative">
        {isMediumSize && (
          <div className="py-2.5 text-center font-roboto-condensed text-sm font-bold uppercase">
            <span className="relative">{text.inventory}</span>
          </div>
        )}
        {allInventoryItems ? (
          <>
            <InventoryHeader
              currency={inventory.currency}
              text={text.moneyTypeNames}
              onInfosButtonClick={openEncumbranceSlideover}
              onCurrencyButtonClick={openCurrencySlideover}
              infosButtonChildren={
                <div className="flex w-max flex-col items-start gap-0.5">
                  <span>
                    {text.weightCarried}:{" "}
                    <span className="text[#12181c]">
                      <span>
                        {getTotalWeight(
                          allInventoryItems,
                          character.preferences.coinWeight,
                          inventory.currency,
                        )}
                      </span>
                      <span className="text-10px ml-0.75 text-[color-mix(in_srgb,#12181c,transparent_60%)]">
                        lbs.
                      </span>
                    </span>
                  </span>
                  <span className="text-10px font-normal text-[#75838b]">
                    {encumbranceLabel}
                  </span>
                </div>
              }
            />
            <CharacterInventoryFilters
              text={text}
              allInventoryItems={allInventoryItems}
              setFilteredItems={setFilteredItems}
              lang={lang}
              openManageInventorySlideover={openManageInventorySlideover}
            />
            <div>
              <div className="flex min-h-0 flex-col p-0">
                <CharacterInventoryTabs
                  containers={containerGroups.map(({ id, equipment }) => ({
                    name: !equipment
                      ? text.equipment
                      : getEquipmentName(equipment, lang, text.equipmentNames),
                    id,
                  }))}
                  otherFiltersButtonText={text.tabs}
                  selectedTab={selectedTab}
                  setSelectedTab={setSelectedTab}
                />
                <div>
                  {showEquipmentSection && (
                    <EquipmentSection
                      character={character}
                      inventoryId={inventory.id}
                      equippedItems={equippedItems}
                      visibleContainerGroups={visibleContainerGroups}
                      text={text}
                      lang={lang}
                    />
                  )}
                  {showAttunementSection && (
                    <AttunementSection
                      character={character}
                      allInventoryItems={allInventoryItems}
                      text={text}
                      lang={lang}
                      inventoryId={inventory.id}
                    />
                  )}
                  {showPossessionsSection && (
                    <PossessionsSection inventory={inventory} text={text} />
                  )}
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
