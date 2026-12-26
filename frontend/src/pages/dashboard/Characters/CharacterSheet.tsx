import Loading from "@/components/Loading";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useMemo } from "react";
import { useErrorBoundary } from "react-error-boundary";
import { useTranslation } from "react-i18next";
import type { Character } from "~dtos/dto/character-dto";
import type { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { getTotalProficiencyBonus } from "~dtos/utils/equipmentUtils";
import CharacterSheetFormProvider from "../FormProviders/CharacterSheetFormProvider";
import useCharacter from "./hooks/useCharacter";
import useCharacterEquippedItems from "./hooks/useCharacterEquippedItems";
import useCharacterHealth from "./hooks/useCharacterHealth";
import useCharacterSheet from "./hooks/useCharacterSheet";
import useNavigationData from "./hooks/useNavigationData";
import CharacterAbilities from "./partials/abilities/CharacterAbilities";
import CharacterArmorClass from "./partials/armorClass/CharacterArmorClass";
import CharacterSheetHeader from "./partials/CharacterSheetHeader";
import CharacterStatuses from "./partials/CharacterStatuses";
import CharacterSummary from "./partials/CharacterSummary";
import CombatSection from "./partials/CombatSection";
import CharacterHealth from "./partials/health/CharacterHealth";
import HeroicInspiration from "./partials/heroicInspiration/HeroicInspiration";
import CharacterInitiative from "./partials/initiative/CharacterInitiative";
import PhoneSizeSheet from "./partials/PhoneSizeSheet";
import CharacterProficiencies from "./partials/proficiencies/CharacterProficiencies";
import CharacterProficiencyBonus from "./partials/proficiencyBonus/CharacterProficiencyBonus";
import CharacterSavingThrows from "./partials/savingThrows/CharacterSavingThrows";
import CharacterSenses from "./partials/senses/CharacterSenses";
import CharacterSkills from "./partials/skills/CharacterSkills";
import { CharacterSheetSlideoverProvider } from "./partials/slideover/CharacterSheetSlideover";
import CharacterSpeed from "./partials/speed/CharacterSpeed";
import TabletSizeSheet from "./partials/TabletSizeSheet";
import { withCurrentHitPoints } from "./utils/healthUtils";

type CharacterSheetProps = {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
};

export interface CharacterSheetContentProps {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly inventory: Inventory;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText;
  readonly lang: string;
}

function CharacterSheetContent({
  character,
  characterSheet,
}: CharacterSheetProps) {
  const { isSmallSize, isTabletSize, isDesktopSize } = useScreenSize();

  const { showBoundary } = useErrorBoundary();

  const { inventory, equippedItems, isInventoryPending, inventoryError } =
    useCharacterEquippedItems(character);
  const { t, i18n } = useTranslation("characterBuilder");

  const CHARACTER_SHEET_TEXT: CharacterSheetText = t("characterSheet", {
    returnObjects: true,
  }) as CharacterSheetText;

  const lang = i18n.language;

  if (isInventoryPending || !inventory) {
    return <Loading />;
  }

  if (inventoryError) {
    showBoundary(inventoryError);
  }

  const characterSheetContentProps = {
    character,
    characterSheet,
    inventory,
    equippedItems,
    lang,
    text: CHARACTER_SHEET_TEXT,
  };

  return (
    <div className="md:before:h-26 border-t border-[#333] md:border-t-0 md:before:absolute md:before:inset-x-0 md:before:top-px md:before:block md:before:bg-[#2b2b2a] lg:flex lg:justify-center lg:pt-2.5 xl:before:ml-5 xl:before:pr-5">
      <CharacterSheetHeader
        character={character}
        characterSheet={characterSheet}
        equippedItems={equippedItems}
        text={CHARACTER_SHEET_TEXT}
      />
      <div className="max-w-300 mx-auto my-0 transition-all duration-150 lg:translate-x-0">
        <div className="pt-27 flex justify-center md:block md:p-0 lg:mx-auto lg:my-0 lg:p-0">
          {isSmallSize && <PhoneSizeSheet {...characterSheetContentProps} />}
          {isTabletSize && (
            <>
              <CombatSection
                character={character}
                characterSheet={characterSheet}
                equippedItems={equippedItems}
                text={CHARACTER_SHEET_TEXT}
              />
              <TabletSizeSheet {...characterSheetContentProps} />
            </>
          )}
          {isDesktopSize && (
            <>
              <div className="z-1 relative mx-0 -mt-2 mb-2.5 flex w-full justify-between text-center">
                <CharacterAbilities
                  character={character}
                  text={CHARACTER_SHEET_TEXT.abilities}
                />
                <CharacterProficiencyBonus
                  bonus={getTotalProficiencyBonus(character, equippedItems)}
                  text={CHARACTER_SHEET_TEXT.proficiencyBonus}
                />
                <CharacterSpeed
                  character={character}
                  characterSheet={characterSheet}
                  text={CHARACTER_SHEET_TEXT.speeds}
                />
                <HeroicInspiration
                  characterSheet={characterSheet}
                  text={CHARACTER_SHEET_TEXT.heroicInspiration}
                />
                <CharacterHealth
                  character={character}
                  characterSheet={characterSheet}
                  equippedItems={equippedItems}
                  text={CHARACTER_SHEET_TEXT.hitPoints}
                />
              </div>
              <div className="h-192.5 relative">
                <CharacterSavingThrows
                  character={character}
                  characterSheet={characterSheet}
                  text={CHARACTER_SHEET_TEXT.savingThrows}
                  equippedItems={equippedItems}
                  lang={lang}
                />
                <CharacterSenses
                  character={character}
                  characterSheet={characterSheet}
                  equippedItems={equippedItems}
                  text={CHARACTER_SHEET_TEXT.senses}
                />
                <CharacterProficiencies
                  character={character}
                  characterSheet={characterSheet}
                  equippedItems={equippedItems}
                  lang={lang}
                  text={CHARACTER_SHEET_TEXT.proficiencies}
                />
                <CharacterSkills
                  character={character}
                  characterSheet={characterSheet}
                  equippedItems={equippedItems}
                  text={CHARACTER_SHEET_TEXT.skills}
                  lang={lang}
                />
                <div className="absolute right-0 top-0">
                  <div className="w-136">
                    <div className="flex">
                      <CharacterInitiative
                        character={character}
                        characterSheet={characterSheet}
                        text={CHARACTER_SHEET_TEXT.initiative}
                        equippedItems={equippedItems}
                      />
                      <CharacterArmorClass
                        character={character}
                        equippedItems={equippedItems}
                        text={CHARACTER_SHEET_TEXT.armorClass}
                        characterSheet={characterSheet}
                      />
                      <CharacterStatuses
                        character={character}
                        characterSheet={characterSheet}
                        equippedItems={equippedItems}
                        text={CHARACTER_SHEET_TEXT}
                      />
                    </div>
                  </div>
                </div>
                <CharacterSummary {...characterSheetContentProps} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function LoadedCharacterSheet({
  character,
  characterSheet: storedCharacterSheet,
}: CharacterSheetProps) {
  const { totalHitPoints } = useCharacterHealth(character);
  const characterSheet = useMemo(
    () => withCurrentHitPoints(storedCharacterSheet, totalHitPoints),
    [storedCharacterSheet, totalHitPoints],
  );

  return (
    <CharacterSheetFormProvider characterSheet={characterSheet}>
      <CharacterSheetSlideoverProvider>
        <CharacterSheetContent
          character={character}
          characterSheet={characterSheet}
        />
      </CharacterSheetSlideoverProvider>
    </CharacterSheetFormProvider>
  );
}

function getFirstDefinedError(...errors: Array<unknown>) {
  return errors.find((error) => error !== null && error !== undefined);
}

function CharacterSheetPage() {
  const { characterId } = useNavigationData();
  const { showBoundary } = useErrorBoundary();
  const { character, isPending, error } = useCharacter(characterId);

  const {
    characterSheet,
    isPending: isCharacterSheetPending,
    error: characterSheetError,
  } = useCharacterSheet(character?.characterSheetId);

  const firstError = getFirstDefinedError(error, characterSheetError);

  if (firstError) {
    showBoundary(firstError);
  }

  const isFetchingData = isPending || isCharacterSheetPending;

  if (isFetchingData) {
    return <Loading />;
  }

  if (!character || !characterSheet) {
    return <Loading />;
  }

  return (
    <LoadedCharacterSheet
      character={character}
      characterSheet={characterSheet}
    />
  );
}

export default function CharacterSheet() {
  return <CharacterSheetPage />;
}
