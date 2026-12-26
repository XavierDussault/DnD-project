import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { Damage } from "~dtos/dto/damage";
import Spell from "~dtos/types/spell.type";
import { getScalingDelta } from "~dtos/utils/spellcastingUtils";
import DamageLine from "./DamageLine";
import ScalingLine from "./ScalingLine";

interface Props {
  readonly spell: Spell;
  readonly damage?: Damage;
  readonly extraDamage?: Damage;
  readonly damageBonus?: number;
  readonly rays?: number;
  readonly targets?: number;
  readonly area?: Spell["area"];
  readonly duration?: boolean;
  readonly text: SpellCardText["description"]["spellCasting"];
}

export default function SpellScalingSummary({
  spell,
  damage,
  extraDamage,
  damageBonus,
  rays,
  targets,
  area,
  duration,
  text,
}: Props) {
  const additionalRays = getScalingDelta(spell.baseCount, rays);
  const additionalTargets = getScalingDelta(spell.baseCount, targets);
  const isAreaExtended = area && area.distance !== spell.area?.distance;

  return (
    <>
      {damage && (
        <ScalingLine>
          <DamageLine
            label={text.damage}
            damage={damage}
            damageBonus={damageBonus}
            damageTypesText={text.damageTypes}
          />
          {spell.baseCount && (
            <span className="mt-0.5 block text-xs leading-[1.2] text-[#75838b]">
              {`(${spell.baseCount} ${rays ? text.rays : text.targets})`}
            </span>
          )}
          {extraDamage && (
            <div className="mt-2.5">
              <DamageLine
                label={text.extraDamage}
                damage={extraDamage}
                damageTypesText={text.damageTypes}
              />
            </div>
          )}
        </ScalingLine>
      )}
      {additionalRays !== undefined && (
        <ScalingLine>{`${text.additionnalRays}: ${additionalRays}`}</ScalingLine>
      )}
      {additionalTargets !== undefined && (
        <ScalingLine>{`${text.additionnalTargetss}: ${additionalTargets}`}</ScalingLine>
      )}
      {isAreaExtended && (
        <ScalingLine>{`${text.extendedArea}: ${area.distance} ${text.feet}`}</ScalingLine>
      )}
      {duration && <ScalingLine>{text.extendedDuration}</ScalingLine>}
    </>
  );
}
