import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import SpellSlotLevelRow from "./SpellSlotLevelRow";

interface Props {
  readonly character: Character;
  readonly spellSlots: Record<number, number>;
  readonly poolType: SpellSlotPoolType;
  readonly labelPrefix: string;
  readonly text: CharacterSheetText["spells"];
}

export default function SpellSlotsManagementBody({
  character,
  spellSlots,
  poolType,
  labelPrefix,
  text,
}: Props) {
  return (
    <div className="p-2.5">
      {Object.entries(spellSlots).map(([level, count]) => (
        <SpellSlotLevelRow
          key={`${labelPrefix}-level-${level}`}
          character={character}
          level={Number(level)}
          count={count}
          poolType={poolType}
          labelPrefix={labelPrefix}
          text={text}
        />
      ))}
    </div>
  );
}
