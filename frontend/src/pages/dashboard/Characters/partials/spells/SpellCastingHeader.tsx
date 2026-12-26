import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { getSpellCastingModifier } from "@/pages/dashboard/CharacterBuilder/components/ClassName/utils/spellUtils";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { ClassName } from "~dtos/enums/class-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import useCharacterClasses from "../../hooks/useCharacterClasses";
import { getSpellAttackBonus, getSpellSaveDc } from "../../utils/spellsUtils";
import SpellCastingInfoGroup from "./SpellCastingInfoGroup";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["spells"];
}

interface SpellcastingModifierGroup {
  characterClasses: (ClassName | SubClassName)[];
  modifier: number;
}

export default function SpellCastingHeader({
  character,
  equippedItems,
  text,
}: Props) {
  const characterClasses = useCharacterClasses(character);

  const modifierGroups = useMemo<SpellcastingModifierGroup[]>(() => {
    const groups = new Map<number, SpellcastingModifierGroup>();

    characterClasses.forEach(({ classLevel, characterClass, subClass }) => {
      const classModifier = getSpellCastingModifier(
        character.abilityScores,
        equippedItems,
        characterClass,
      );
      const subClassModifier =
        classModifier === undefined
          ? getSpellCastingModifier(
              character.abilityScores,
              equippedItems,
              subClass,
            )
          : undefined;

      const modifier = classModifier ?? subClassModifier;
      if (modifier === undefined) {
        return;
      }

      const identifier: ClassName | SubClassName | undefined =
        classModifier !== undefined ? classLevel.name : subClass?.name;

      if (!identifier) {
        return;
      }

      const existing = groups.get(modifier);
      if (existing) {
        existing.characterClasses.push(identifier);
      } else {
        groups.set(modifier, {
          characterClasses: [identifier],
          modifier,
        });
      }
    });

    return Array.from(groups.values());
  }, [characterClasses, character.abilityScores, equippedItems]);

  const modifierData = modifierGroups.map(
    ({ characterClasses: classes, modifier }) => ({
      characterClasses: classes,
      value: modifier,
    }),
  );

  const attackData = modifierGroups.map(
    ({ characterClasses: classes, modifier }) => ({
      characterClasses: classes,
      value: getSpellAttackBonus(character, equippedItems, modifier),
    }),
  );

  const saveDcData = modifierGroups.map(
    ({ characterClasses: classes, modifier }) => ({
      characterClasses: classes,
      value: getSpellSaveDc(character, equippedItems, modifier),
    }),
  );

  return (
    <div>
      {modifierGroups.length > 0 && (
        <div className="mb-2.5 flex w-full flex-col border-b border-[#eaeaea] pb-2.5">
          <div className="gap-3.75 flex flex-1 justify-center">
            <SpellCastingInfoGroup
              section={{
                key: "spellcasting-modifier",
                name: text.modifier,
                displaySign: true,
              }}
              spellCastingData={modifierData}
              text={text.classes}
            />
            <SpellCastingInfoGroup
              section={{
                key: "spellcasting-attack",
                name: text.spellAttack,
                displaySign: true,
              }}
              spellCastingData={attackData}
              text={text.classes}
            />
            <SpellCastingInfoGroup
              section={{
                key: "spellcasting-save-dc",
                name: text.saveDc,
                displaySign: false,
              }}
              spellCastingData={saveDcData}
              text={text.classes}
            />
          </div>
        </div>
      )}
    </div>
  );
}
