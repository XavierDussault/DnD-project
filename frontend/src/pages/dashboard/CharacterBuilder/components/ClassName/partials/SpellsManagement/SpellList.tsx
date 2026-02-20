import EmptyDataComponent from "@/components/EmptyDataComponent";
import Spell from "~dtos/constants/spells/spell";
import SpellCard from "./SpellCard/SpellCard";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { Character } from "~dtos/dto/character-dto";
import useCharacterClass from "@/pages/dashboard/Characters/hooks/useCharacterClass";
import { filterPreciseLevelsSpells } from "~dtos/utils/spellsUtils";
import { SpellCastingMethod } from "~dtos/constants/classes/character-class";
import { useSubClassSpells } from "../hooks/useSubClassSpells";
import { useCharacterClassContext } from "../hooks/useCharacterClassContext";
import { SpellSectionIds } from "../../utils/spell-section-ids";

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
}: Props) {
  const { learnSpell, removeSpell } = useCharacterClass(character?.id);
  const { classLevel, subClass } = useCharacterClassContext();
  const { learnedSpells, additionalCantrips, additionalSpells } =
    useSubClassSpells(classLevel, subClass, character);

  const isSpellbookList =
    sectionId === SpellSectionIds.ADD_SPELL && spellcastingMethod === "spellbook";
  const addSpell = (spell: Spell) => {
    learnSpell({
      name: spell.name,
      edition: spell.edition,
      spellbook: isSpellbookList,
    });
  };
  const deleteSpell = (spell: Spell) => {
    removeSpell({
      name: spell.name,
      edition: spell.edition,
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
        ? characterSpells.filter((knownSpell) =>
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
          isAdded={[characterSpells ?? [], additionalSpells, additionalCantrips]
            .flat()
            ?.some((characterSpell) => characterSpell.name === spell.name)}
          spellcastingMethod={spellcastingMethod}
          canLearn={numberUnderThisLevel < maxPossible}
          sectionId={sectionId}
          alwaysReady={[...learnedSpells, ...additionalCantrips].includes(
            spell,
          )}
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
