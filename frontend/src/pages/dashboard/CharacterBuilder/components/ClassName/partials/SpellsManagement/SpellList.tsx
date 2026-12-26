import EmptyDataComponent from "@/components/EmptyDataComponent";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import useCharacterClass from "@/pages/dashboard/Characters/hooks/useCharacterClass";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { Character } from "~dtos/dto/character-dto";
import { SpellCastingMethod } from "~dtos/types/character-class.type";
import Spell from "~dtos/types/spell.type";
import { filterPreciseLevelsSpells } from "~dtos/utils/spellsUtils";
import { SpellSectionIds } from "../../utils/spell-section-ids";
import { computeSubClassSpells } from "../../utils/spellUtils";
import { useCharacterClassContext } from "../hooks/useCharacterClassContext";
import SpellCard from "./SpellCard/SpellCard";

interface Props {
  readonly spells: Spell[];
  readonly emptyDataText: { title: string; description: string };
  readonly cardText: SpellCardText;
  readonly lang: string;
  readonly character?: Character;
  readonly maxCantrips: number;
  readonly maxSpells: number;
  readonly maxSpellLevel: number;
  readonly spellcastingMethod: SpellCastingMethod;
  readonly sectionId: SpellSectionIds;
  readonly mode?: DisplayMode;
}

export default function SpellList({
  spells,
  emptyDataText,
  cardText,
  lang,
  character = undefined,
  maxCantrips,
  maxSpells,
  maxSpellLevel,
  spellcastingMethod,
  sectionId,
  mode = DisplayMode.REGULAR,
}: Props) {
  const { learnSpell, removeSpell } = useCharacterClass(character?.id);
  const { classLevel, subClass } = useCharacterClassContext();
  const { learnedSpells, additionalCantrips, additionalSpells } =
    computeSubClassSpells(classLevel, subClass, character);

  const isSpellbookList =
    sectionId === SpellSectionIds.ADD_SPELL &&
    spellcastingMethod === "spellbook";
  const addSpell = (spell: Spell) => {
    learnSpell({
      name: spell.name,
      edition: spell.edition,
      spellbook: isSpellbookList,
      className: classLevel.name,
    });
  };
  const deleteSpell = (spell: Spell) => {
    removeSpell({
      name: spell.name,
      edition: spell.edition,
      className: classLevel.name,
      spellbook: isSpellbookList,
    });
  };

  const characterSpells = isSpellbookList
    ? character?.spellbook
    : character?.spells;

  return spells.length ? (
    spells.map((spell) => {
      const maxPossible = spell.level === 0 ? maxCantrips : maxSpells;
      const numberUnderThisLevel = characterSpells
        ? characterSpells.filter(({ spell: knownSpell }) =>
            filterPreciseLevelsSpells(
              knownSpell,
              spell.level === 0
                ? [0]
                : Array.from({ length: maxSpellLevel }, (_, i) => i + 1),
            ),
          ).length
        : 0;

      return (
        <SpellCard
          key={`${spell.name}.${spell.edition}`}
          spell={spell}
          text={cardText}
          lang={lang}
          onLearnClicked={addSpell}
          onDeleteClicked={deleteSpell}
          isAdded={[
            characterSpells?.map(
              ({ spell: characterSpell }) => characterSpell,
            ) ?? [],
            additionalSpells,
            additionalCantrips,
          ]
            .flat()
            ?.some((characterSpell) => characterSpell.name === spell.name)}
          spellcastingMethod={spellcastingMethod}
          canLearn={numberUnderThisLevel < maxPossible}
          sectionId={sectionId}
          alwaysReady={[...learnedSpells, ...additionalCantrips].includes(
            spell,
          )}
          mode={mode}
        />
      );
    })
  ) : (
    <EmptyDataComponent
      title={emptyDataText.title}
      description={emptyDataText.description}
      iconName="Sparkles"
    />
  );
}
