import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { getAbilityScoreModifier } from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { DamageType } from "~dtos/enums/damage-type";
import { ActionGrant } from "~dtos/types/action-grant";
import { getTotalProficiencyBonus } from "~dtos/utils/equipmentUtils";
import {
  formatDamage,
  getDamageType,
  getGrantAbility,
  getGrantDamage,
} from "../../../../utils/attackFormatUtils";
import AreaShapeIcon from "../../../AreaShapeIcon";
import DamageTypeIcon from "../../../DamageTypeIcon";
import DetailRow from "./DetailRow";

interface Props {
  readonly grant: ActionGrant;
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["actions"];
}

function renderAttackRangeValue(
  attack: Extract<ActionGrant, { kind: "attack" }>["attack"],
  text: CharacterSheetText["actions"],
) {
  if (attack.reach) {
    return (
      <>
        {attack.reach} {text.feet} {text.reach}
      </>
    );
  }

  if (attack.range) {
    return (
      <>
        {attack.range.normal}
        {attack.range.long && `/${attack.range.long}`} {text.feet}
      </>
    );
  }

  return <>--</>;
}

export default function ActionGrantDetails({
  grant,
  character,
  equippedItems,
  text,
}: Props) {
  const ability = getGrantAbility(grant, character, equippedItems);
  const damage = getGrantDamage(grant, character, equippedItems);
  const formattedDamage = damage !== undefined ? formatDamage(damage) : null;
  const damageType = damage !== undefined ? getDamageType(damage) : undefined;

  const dc =
    grant.kind === "save-effect" && ability !== undefined
      ? 8 +
        getTotalProficiencyBonus(character, equippedItems) +
        getAbilityScoreModifier(ability, character.abilityScores, equippedItems)
      : undefined;

  return (
    <div
      className="mt-2.5 flex flex-col gap-1.5 border-t border-theme-1/60 pt-2.5"
      role="list"
    >
      <DetailRow label={text.actionType}>
        {text.timeUnits[grant.actionTime]}
      </DetailRow>

      {ability !== undefined && (
        <DetailRow label={text.attackAndSave}>
          {text.abilityNames[ability].slice(0, 3).toUpperCase()}
          {dc !== undefined && ` ${dc}`}
        </DetailRow>
      )}

      {formattedDamage !== null && (
        <DetailRow label={text.damage}>{formattedDamage}</DetailRow>
      )}

      {damageType && damageType !== DamageType.NONE && (
        <DetailRow label={text.damageType}>
          <span
            className={`ddbc-damage-type-icon ddbc-damage-type-icon--${damageType}`}
            aria-label={`${damageType} damage`}
          >
            <DamageTypeIcon damageType={damageType} text={text.damageTypes} />
          </span>
          {text.damageTypes[damageType]}
        </DetailRow>
      )}

      {grant.kind === "attack" && (
        <DetailRow label={text.rangeOrArea}>
          {renderAttackRangeValue(grant.attack, text)}
        </DetailRow>
      )}

      {grant.kind === "save-effect" && (
        <DetailRow label={text.rangeOrArea}>
          {grant.saveEffect.areaSize} {text.feet}
          <AreaShapeIcon
            shapeName={grant.saveEffect.areaShape}
            className="ml-0.75 inline-block size-4 cursor-pointer align-top"
          />
        </DetailRow>
      )}
    </div>
  );
}
