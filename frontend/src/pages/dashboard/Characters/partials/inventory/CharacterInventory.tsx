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
import SummarySection from "../summary/SummarySection";
import SummarySubSectionContainer from "../summary/SummarySubSectionContainer";
import SummaryTabs, { SummaryTab } from "../summary/SummaryTabs";
import useSummaryTabs from "../summary/useSummaryTabs";
import AttunementSection from "./attunement/AttunementSection";
import CharacterInventoryFilters from "./CharacterInventoryFilters";
import EquipmentSection from "./equipment/EquipmentSection";
import InventoryHeader from "./InventoryHeader";
import PossessionsSection from "./PossessionsSection";

type InventoryTab = `container-${string}` | "attunement" | "possessions";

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
  const { selectedTab, setSelectedTab, isTabVisible } =
    useSummaryTabs<InventoryTab>();
  const [filteredItems, setFilteredItems] = useState<CharacterEquipmentItem[]>(
    [],
  );
  const { equippedItems, allInventoryItems } =
    useCharacterEquippedItems(character);

  const encumbrance = useCharacterEncumbrance(character);
  const encumbranceLabel = text[getEncumbranceTextKey(encumbrance.level)];

  const containerGroups = useMemo(
    () => groupItemsByContainer(filteredItems),
    [filteredItems],
  );

  const tabs: SummaryTab<InventoryTab>[] = [
    ...containerGroups.map(
      ({ id, equipment }): SummaryTab<InventoryTab> => ({
        key: `container-${id}`,
        label: equipment
          ? getEquipmentName(equipment, lang, text.equipmentNames)
          : text.equipment,
      }),
    ),
    { key: "attunement", label: text.tabs.attunement },
    { key: "possessions", label: text.tabs.possessions },
  ];

  const showEquipmentSection =
    selectedTab === "all" || selectedTab.startsWith("container-");

  const visibleContainerGroups = containerGroups.filter(({ id }) =>
    isTabVisible(`container-${id}`),
  );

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
      deps: [character, inventory, text, lang],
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
    <SummarySection title={text.inventory}>
      {" "}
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
              <SummaryTabs
                tabs={tabs}
                allLabel={text.tabs.all}
                selectedTab={selectedTab}
                onTabSelected={setSelectedTab}
              />
              <SummarySubSectionContainer>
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
                {isTabVisible("attunement") && (
                  <AttunementSection
                    character={character}
                    allInventoryItems={allInventoryItems}
                    text={text}
                    lang={lang}
                    inventoryId={inventory.id}
                  />
                )}
                {isTabVisible("possessions") && (
                  <PossessionsSection inventory={inventory} text={text} />
                )}
              </SummarySubSectionContainer>
            </div>
          </div>
        </>
      ) : null}
    </SummarySection>
  );
}
