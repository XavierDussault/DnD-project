import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import SpellSlotsManagementBody from "./SpellSlotsManagementBody";
import SpellSlotsManagementHeader from "./SpellSlotsManagementHeader";

interface Props {
  readonly character: Character;
  readonly spellSlots: Record<number, number>;
  readonly poolType: SpellSlotPoolType;
  readonly title: string;
  readonly text: CharacterSheetText["spells"];
}

export default function SpellSlotsManagementSection({
  character,
  spellSlots,
  poolType,
  title,
  text,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <SpellSlotsManagementHeader
        spellSlots={spellSlots}
        title={title}
        isOpen={isOpen}
        onOpen={setIsOpen}
        text={text}
      />
      {isOpen && (
        <SpellSlotsManagementBody
          character={character}
          spellSlots={spellSlots}
          poolType={poolType}
          labelPrefix={title}
          text={text}
        />
      )}
    </>
  );
}
