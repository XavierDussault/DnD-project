import AttunementIcon from "@/assets/icons/Attunement.svg?react";
import MeleeWeapon from "@/assets/icons/MeleeWeapon.svg?react";
import RangedWeapon from "@/assets/icons/RangedWeapon.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import {
  checkWeaponProficiency,
  createUnownedEquipmentItem,
  mapToCharacterEquipmentItem,
} from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { getRarityClassName } from "@/pages/dashboard/Equipment/utils/equipment-utils";
import { useMemo } from "react";
import { Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Damage } from "~dtos/dto/damage";
import { Inventory } from "~dtos/dto/inventory";
import { Rarity } from "~dtos/enums/equipment/rarity";
import {
  WeaponProperty,
  WeaponType,
} from "~dtos/enums/equipment/weapon-classification";
import {
  getEquipmentWeaponDamageBonus,
  getTotalProficiencyBonus,
} from "~dtos/utils/equipmentUtils";
import useWeaponAttackModifier from "../../../hooks/useWeaponAttackModifier";
import {
  formatDamage,
  getVersatileDamage,
} from "../../../utils/attackFormatUtils";
import {
  getFightingStyleWeaponBonus,
  isThrownMeleeWeapon,
  WeaponHandling,
} from "../../../utils/fightingStyleUtils";
import { DamageEntry } from "../../summary/DamageButton";
import { DistanceValue, EmptyRangeValue } from "../../summary/DistanceValue";
import { useEquipmentSlideover } from "../../summary/slideovers/inventory/useEquipmentSlideover";
import WeaponNotes from "../../summary/WeaponNotes";
import AttackRow, { MinMaxRangeValue } from "./AttackRow";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly weapon: Weapon;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["actions"];
  readonly lang: string;
}

export default function WeaponAttack({
  character,
  characterSheet,
  weapon,
  equippedItems,
  text,
  lang,
}: Props) {
  const {
    name,
    weaponGroup,
    reach,
    range,
    attackBonus,
    damageBonus,
    requireAttunement,
  } = weapon;
  const abilityModifier = useWeaponAttackModifier(character, weapon);

  const equippedItem = useMemo(
    () => equippedItems.find((item) => item.name === weapon.name),
    [equippedItems, weapon.name],
  );

  const mappedItem = useMemo(() => {
    if (!equippedItem) {
      return createUnownedEquipmentItem(weapon);
    }
    return (
      mapToCharacterEquipmentItem([equippedItem])[0] ??
      createUnownedEquipmentItem(weapon)
    );
  }, [equippedItem, weapon]);

  const openSlideover = useEquipmentSlideover(
    character,
    mappedItem,
    lang,
    text.equipments,
  );

  const weaponAttackBonus = useMemo(() => {
    const isProficient = checkWeaponProficiency(
      weapon,
      character,
      characterSheet,
      equippedItems,
    );
    return (
      abilityModifier +
      (attackBonus ?? 0) +
      (isProficient ? getTotalProficiencyBonus(character, equippedItems) : 0)
    );
  }, [
    weapon,
    character,
    characterSheet,
    equippedItems,
    abilityModifier,
    attackBonus,
  ]);

  const weaponDamageBonus =
    abilityModifier +
    (damageBonus ?? 0) +
    getEquipmentWeaponDamageBonus(weapon, equippedItems);

  const getStyleBonus = (handling: WeaponHandling) =>
    getFightingStyleWeaponBonus(character, weapon, handling, equippedItems);
  const getDamageEntry = (
    weaponDamage: Damage,
    handling: WeaponHandling,
  ): DamageEntry => ({
    label:
      formatDamage(
        weaponDamage,
        weaponDamageBonus + getStyleBonus(handling).damageBonus,
      ) ?? "--",
    damageType: weaponDamage.type,
  });

  const icon =
    weaponGroup.type === WeaponType.MELEE ? (
      <MeleeWeapon className="inline-block size-4 align-top" />
    ) : (
      <RangedWeapon className="inline-block size-4 align-top" />
    );

  const weaponRange = range ? (
    <MinMaxRangeValue min={range.min} max={range.max} />
  ) : (
    <EmptyRangeValue />
  );
  const rangeDisplay = reach ? (
    <DistanceValue value={reach} unit={text.feet} />
  ) : (
    weaponRange
  );

  const versatileDamage = weapon.properties.includes(WeaponProperty.VERSATILE)
    ? getVersatileDamage(weaponGroup.damage)
    : undefined;

  const damage = {
    primary: getDamageEntry(weaponGroup.damage, "oneHanded"),
    secondary: versatileDamage && getDamageEntry(versatileDamage, "twoHanded"),
  };

  const hasThrownBonus =
    isThrownMeleeWeapon(weapon) &&
    getStyleBonus("thrown").damageBonus >
      getStyleBonus("oneHanded").damageBonus;

  const weaponName = (
    <span
      className={
        weapon.rarity === Rarity.COMMON
          ? "text-[#242528]"
          : `${getRarityClassName(weapon.rarity)} pr-0.75 italic`
      }
    >
      {text.equipmentNames[name]}
      {requireAttunement.needsAttunement && (
        <AttunementIcon className="ml-0.75 inline-block size-3 align-top" />
      )}
    </span>
  );
  const notes = (
    <WeaponNotes
      weapon={weapon}
      character={character}
      equippedItems={equippedItems}
      text={text}
      lang={lang}
    />
  );
  const bonus = {
    mode: "attack" as const,
    value: weaponAttackBonus + getStyleBonus("oneHanded").attackBonus,
  };

  return (
    <>
      <AttackRow
        icon={icon}
        name={weaponName}
        subtitle={
          <span>
            {weaponGroup.type === WeaponType.MELEE
              ? text.meleeWeapon
              : text.rangedWeapon}
          </span>
        }
        range={rangeDisplay}
        rangeCaption={reach ? text.reach : undefined}
        bonus={bonus}
        damage={damage}
        notes={notes}
        text={text}
        onClick={openSlideover}
      />
      {hasThrownBonus && (
        <AttackRow
          icon={icon}
          name={weaponName}
          subtitle={<span>{text.thrownWeapon}</span>}
          range={weaponRange}
          bonus={bonus}
          damage={{ primary: getDamageEntry(weaponGroup.damage, "thrown") }}
          notes={notes}
          text={text}
          onClick={openSlideover}
        />
      )}
    </>
  );
}
