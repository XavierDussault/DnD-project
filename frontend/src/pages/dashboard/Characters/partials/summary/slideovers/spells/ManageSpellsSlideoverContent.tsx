import EmptyDataComponent from "@/components/EmptyDataComponent";
import CharacterSpellsText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSpellsText";
import { CharacterClassProvider } from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/context/CharacterClassContext";
import { CharacterSpellProvider } from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/context/CharacterSpellContext";
import useCharacterClasses from "@/pages/dashboard/Characters/hooks/useCharacterClasses";
import { useSubClassSpells } from "@/pages/dashboard/Characters/hooks/useSubClassSpells";
import { Character } from "~dtos/dto/character-dto";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import useSpellcastingSlots from "../../../spells/hooks/useSpellcastingSlots";
import ClassSpellManagement from "./ClassSpellManagement";
import SpellSlotsManagementSection from "./SpellSlotsManagementSection";

interface Props {
  readonly character: Character;
  readonly text: CharacterSpellsText;
}

export default function ManageSpellsSlideoverContent({
  character,
  text,
}: Props) {
  const { spellSlots, pactSlots } = useSpellcastingSlots(character);
  const classesInfos = useCharacterClasses(character);
  const { learnedSpells } = useSubClassSpells(
    classesInfos.map(({ classLevel, subClass }) => ({ classLevel, subClass })),
    character,
  );

  const canCastSpells =
    classesInfos.some(({ hasSpellCasting }) => hasSpellCasting) ||
    learnedSpells.length > 0;

  return canCastSpells ? (
    <>
      <div className="flex flex-col gap-1.5">
        {Object.entries(spellSlots).length > 0 && (
          <SpellSlotsManagementSection
            spellSlots={spellSlots}
            title={text.spellSlots}
            text={text}
            character={character}
            poolType={SpellSlotPoolType.SPELLCASTING}
          />
        )}
        {pactSlots && (
          <SpellSlotsManagementSection
            spellSlots={{ [pactSlots.slotLevel]: pactSlots.slotCount }}
            title={text.pactMagic}
            text={text}
            character={character}
            poolType={SpellSlotPoolType.PACT_MAGIC}
          />
        )}
      </div>
      {character.classes.map((classLevel) => (
        <CharacterClassProvider
          key={classLevel.name}
          character={character}
          classLevel={classLevel}
        >
          <CharacterSpellProvider>
            <ClassSpellManagement text={text.classes} />
          </CharacterSpellProvider>
        </CharacterClassProvider>
      ))}
    </>
  ) : (
    <EmptyDataComponent
      title={text.emptySlideoverData.title}
      description={text.emptySlideoverData.description}
      iconName="Sparkles"
    />
  );
}
