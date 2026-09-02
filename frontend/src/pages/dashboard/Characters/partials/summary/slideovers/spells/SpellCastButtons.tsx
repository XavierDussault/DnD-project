import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import {
  SpellAvailability,
  getNextPoolUsage,
} from "@/pages/dashboard/Characters/utils/spellsUtils";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import { SpellAttackSource } from "../../../actions/attackTable/SpellAttack";

interface Props {
  readonly spellSource: SpellAttackSource;
  readonly spellcasting: SpellAvailability;
  readonly pactMagic: SpellAvailability;
  readonly equipmentAvailability: SpellAvailability;
  readonly onCastFromPool: (
    poolType: SpellSlotPoolType,
    usedSlots: number,
  ) => void;
  readonly onCastFromItem: () => void;
  readonly text: SpellCardText["description"]["spellCasting"];
}

export const CAST_BUTTON_CLASS =
  "min-h-5.5 duration-50 leading-6.5 relative inline-block rounded-[3px] border border-transparent bg-theme-1 px-1.5 text-[10px] font-normal uppercase text-white transition-all hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa]";

export const CHARGE_BADGE_CLASS =
  "left-1.25 absolute -top-2.5 rounded-[3px] border border-theme-1 bg-white px-1 py-px text-[10px] font-bold uppercase leading-none text-theme-1";

export default function SpellCastButtons({
  spellSource,
  spellcasting,
  pactMagic,
  equipmentAvailability,
  onCastFromPool,
  onCastFromItem,
  text,
}: Props) {
  const { equipmentSpellConfig, spell } = spellSource;
  const isAtWill = equipmentSpellConfig?.cost === 0 || spell.level === 0;

  if (isAtWill) {
    return <span>{text.atWill}</span>;
  }

  if (equipmentSpellConfig) {
    return (
      equipmentAvailability.applicable && (
        <button
          type="button"
          disabled={!equipmentAvailability.canCast}
          className={CAST_BUTTON_CLASS}
          onClick={onCastFromItem}
        >
          <span>
            {`${equipmentSpellConfig.cost} ${
              equipmentSpellConfig.cost > 1 ? text.charges : text.charge
            }`}
          </span>
          <span className={CHARGE_BADGE_CLASS}>
            {equipmentAvailability.remainingCharges}
          </span>
        </button>
      )
    );
  }

  return (
    <>
      {spellcasting.applicable && (
        <button
          type="button"
          disabled={!spellcasting.canCast}
          className={CAST_BUTTON_CLASS}
          onClick={() =>
            onCastFromPool(
              SpellSlotPoolType.SPELLCASTING,
              getNextPoolUsage(spellcasting),
            )
          }
        >
          <span>{text.spells}</span>
          <span className={CHARGE_BADGE_CLASS}>
            {spellcasting.remainingCharges}
          </span>
        </button>
      )}
      {pactMagic.applicable && (
        <button
          type="button"
          disabled={!pactMagic.canCast}
          className={CAST_BUTTON_CLASS}
          onClick={() =>
            onCastFromPool(
              SpellSlotPoolType.PACT_MAGIC,
              getNextPoolUsage(pactMagic),
            )
          }
        >
          <span>{text.pact}</span>
          <span className={CHARGE_BADGE_CLASS}>
            {pactMagic.remainingCharges}
          </span>
        </button>
      )}
    </>
  );
}
