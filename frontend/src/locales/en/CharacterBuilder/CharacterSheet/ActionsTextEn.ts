import ActionsText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ActionsText";
import { ActionTextEn } from "../../ActionTextEn";
import { AbilityTextEn } from "../../Character/AbilityTextEn";
import { CharacterClassTextEn } from "../../Character/CharacterClassTextEn";
import { ClassFeatureTextEn } from "../../Character/CharacterFeatureTextEn";
import { DamageTypeTextEn } from "../../Character/DamageTypeTextEn";
import { FeatTextEn } from "../../Character/FeatTextEn";
import { TimeUnitTextEn } from "../../Character/TimeUnitTextEn";
import { FormsTextEn } from "../../FormsTextEn";
import { SpellCardTextEn } from "../ClassName/SpellManagement/SpellCardTextEn";
import { ArmorCategoryTextEn } from "../Equipment/ArmorCategoryTextEn";
import { EquipmentCardTextEn } from "../Equipment/EquipmentCardTextEn";
import { EquipmentNameTextEn } from "../Equipment/EquipmentNameTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { WeaponPropertiesTextEn } from "../Equipment/WeaponPropertiesTextEn";
import { WeaponsTextEn } from "../Equipment/WeaponsTextEn";
import { SpeciesFeatureNameTextEn } from "../Species/SpeciesFeatureNameTextEn";
import { CombatActionTextEn } from "./CombatActionTextEn";
import { SlotRechargeTextEn } from "./SlotRechargeTextEn";

export const ActionsTextEn: ActionsText = {
  equipmentNames: {
    ...EquipmentNameTextEn,
    ...ArmorCategoryTextEn,
    ...WeaponsTextEn,
    ...ToolsTextEn,
  },
  actions: "Actions",
  attackPerAction: "Attacks per Action",
  all: "All",
  action: "Action",
  bonusAction: "Bonus Action",
  reaction: "Reaction",
  other: "Other",
  actionsInCombat: "Actions in Combat",
  attack: "Attack",
  range: "Range",
  hitDc: "Hit / DC",
  damage: "Damage",
  notes: "Notes",
  limitedUse: "Limited Use",
  uses: "Uses",
  slotRecharge: SlotRechargeTextEn,
  current: "Current",
  confirm: ActionTextEn.confirm,
  clear: ActionTextEn.clear,
  actionType: "Action Type",
  attackAndSave: "Attack/Save",
  damageType: "Damage Type",
  rangeOrArea: "Range/Area",
  meleeWeapon: "Melee Weapon",
  thrownWeapon: "Thrown Weapon",
  rangedWeapon: "Ranged Weapon",
  reach: "Reach",
  feet: "ft.",
  count: "Count",
  targets: "Targets",
  extendedDuration: "Ext. D: (See Description)",
  charges: "Charges",
  spellsSection: "Spells",
  choices: "Choices",
  level: "Level",
  damageTypes: DamageTypeTextEn,
  weaponProperties: WeaponPropertiesTextEn,
  weapons: WeaponsTextEn,
  spells: SpellCardTextEn,
  equipments: EquipmentCardTextEn,
  classNames: CharacterClassTextEn,
  abilityNames: AbilityTextEn,
  combatActions: CombatActionTextEn,
  classFeatureNames: ClassFeatureTextEn,
  speciesFeatureNames: SpeciesFeatureNameTextEn,
  featNames: FeatTextEn,
  select: FormsTextEn,
  timeUnits: TimeUnitTextEn,
};
