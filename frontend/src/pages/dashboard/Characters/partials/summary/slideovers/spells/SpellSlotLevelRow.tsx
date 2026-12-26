import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import ChargesCheckboxCounter from "@/pages/dashboard/CharacterBuilder/components/ChargesCheckboxCounter";
import { Character } from "~dtos/dto/character-dto";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import { useCastFromPool } from "../../../spells/hooks/useCastFromPool";
import { useSpellSlotAvailability } from "../../../spells/hooks/useSpellAvailability";

interface Props {
  readonly character: Character;
  readonly level: number;
  readonly count: number;
  readonly poolType: SpellSlotPoolType;
  readonly labelPrefix: string;
  readonly text: CharacterSheetText["spells"];
}

export default function SpellSlotLevelRow({
  character,
  level,
  count,
  poolType,
  labelPrefix,
  text,
}: Props) {
  const { spellcasting, pactMagic } = useSpellSlotAvailability(
    character,
    level,
  );
  const pool =
    poolType === SpellSlotPoolType.SPELLCASTING ? spellcasting : pactMagic;
  const castFromPool = useCastFromPool(character, level);

  const used = (pool.maxCharges ?? count) - (pool.remainingCharges ?? count);

  return (
    <div className="flex items-center">
      <div className="flex-1 font-roboto-condensed font-bold uppercase">
        {text.spellCard.description.level(level)}
      </div>
      <ChargesCheckboxCounter
        chargeUsed={used}
        chargesAmount={count}
        onChargeUpdated={(newUsed) => castFromPool(poolType, newUsed)}
        checkboxKeyPrefix={`${labelPrefix}-marker-level-${level}`}
      />
    </div>
  );
}
