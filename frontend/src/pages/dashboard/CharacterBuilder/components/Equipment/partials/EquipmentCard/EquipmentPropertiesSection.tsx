import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import DetailRow from "@/pages/dashboard/Characters/partials/summary/slideovers/featuresAndTraits/DetailRow";
import Equipment, { Armor, Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { ArmorType } from "~dtos/enums/armor-type";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { isProficientWith } from "../../utils/equipmentUtils";
import WeaponPropertiesSection from "./WeaponPropertiesSection";

interface Props {
  readonly equipment: Equipment;
  readonly character: Character;
  readonly text: EquipmentCardText["description"]["properties"];
}

function ArmorClassValue({ armor }: { readonly armor: Armor }) {
  const totalAC = armor.armorCategory.armorClass + (armor.armorClassBonus ?? 0);
  const isShield = armor.armorCategory.armorType === ArmorType.SHIELDS;

  return (
    <span className="inline-flex items-center align-top text-[#12181c]">
      {isShield && (
        <span className="mr-px text-xs text-[#75838b]" aria-label="plus">
          +
        </span>
      )}
      <span>{totalAC}</span>
    </span>
  );
}

function WeightValue({ weight }: { readonly weight: number }) {
  if (!weight) {
    return <span>--</span>;
  }
  return (
    <span className="text-[#12181c]">
      <span>{weight}</span>
      <span className="ml-0.75 text-[10px] text-[#75838b]">lbs</span>
    </span>
  );
}

export default function EquipmentPropertiesSection({
  equipment,
  character,
  text,
}: Props) {
  return (
    <div
      className="mt-2.5 flex flex-col gap-1.5 border-t border-t-[#eaeaea] pt-2.5"
      role="list"
    >
      <DetailRow label={text.proficient}>
        {isProficientWith(equipment, character) ? text.yes : text.no}
      </DetailRow>

      {equipment.equipmentType === EquipmentType.ARMOR && (
        <DetailRow label={text.armorClass}>
          <ArmorClassValue armor={equipment as Armor} />
        </DetailRow>
      )}

      {equipment.equipmentType === EquipmentType.WEAPON && (
        <WeaponPropertiesSection
          weapon={equipment as Weapon}
          text={text}
          character={character}
        />
      )}

      <DetailRow label={text.weight}>
        <WeightValue weight={equipment.weight} />
      </DetailRow>

      <DetailRow label={text.cost}>
        {equipment.cost
          ? `${equipment.cost.value} ${
              text.currencies[equipment.cost.currency]
            }`
          : "--"}
      </DetailRow>

      <DetailRow label={text.source}>
        <span className="italic">{equipment.source}</span>
      </DetailRow>
    </div>
  );
}
