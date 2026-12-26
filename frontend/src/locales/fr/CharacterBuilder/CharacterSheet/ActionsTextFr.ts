import ActionsText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ActionsText";
import { ActionTextFr } from "../../ActionTextFr";
import { AbilityTextFr } from "../../Character/AbilityTextFr";
import { CharacterClassTextFr } from "../../Character/CharacterClassTextFr";
import { ClassFeatureTextFr } from "../../Character/CharacterFeatureTextFr";
import { DamageTypeTextFr } from "../../Character/DamageTypeTextFr";
import { FeatTextFr } from "../../Character/FeatTextFr";
import { TimeUnitTextFr } from "../../Character/TimeUnitTextFr";
import { FormsTextFr } from "../../FormsTextFr";
import { SpellCardTextFr } from "../ClassName/SpellManagement/SpellCardTextFr";
import { ArmorCategoryTextFr } from "../Equipment/ArmorCategoryTextFr";
import { EquipmentCardTextFr } from "../Equipment/EquipmentCardTextFr";
import { EquipmentNameTextFr } from "../Equipment/EquipmentNameTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponPropertiesTextFr } from "../Equipment/WeaponPropertiesTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";
import { SpeciesFeatureNameTextFr } from "../Species/SpeciesFeatureNameTextFr";
import { CombatActionTextFr } from "./CombatActionTextFr";
import { SlotRechargeTextFr } from "./SlotRechargeTextFr";

export const ActionsTextFr: ActionsText = {
  equipmentNames: {
    ...EquipmentNameTextFr,
    ...ArmorCategoryTextFr,
    ...WeaponsTextFr,
    ...ToolsTextFr,
  },
  actions: "Actions",
  attackPerAction: "Attaques par action",
  all: "Toutes",
  action: "Action",
  bonusAction: "Action bonus",
  reaction: "Réaction",
  other: "Autre",
  attack: "Attaque",
  actionsInCombat: "Actions en combat",
  range: "Portée",
  hitDc: "Toucher / DC",
  damage: "Dégâts",
  notes: "Notes",
  limitedUse: "Limitée",
  uses: "Usages",
  slotRecharge: SlotRechargeTextFr,
  current: "Actuel",
  confirm: ActionTextFr.confirm,
  clear: ActionTextFr.clear,
  actionType: "Type d'action",
  attackAndSave: "Attaque/Sauvegarde",
  damageType: "Type de dégâts",
  rangeOrArea: "Portée/Zone",
  meleeWeapon: "Arme de mêlée",
  thrownWeapon: "Arme lancée",
  rangedWeapon: "Arme à distance",
  reach: "Portée",
  feet: "pi.",
  count: "Nombre",
  targets: "Cibles",
  extendedDuration: "D. ext. : (voir description)",
  charges: "Charges",
  spellsSection: "Sorts",
  choices: "Choix",
  level: "Niveau",
  damageTypes: DamageTypeTextFr,
  weaponProperties: WeaponPropertiesTextFr,
  weapons: WeaponsTextFr,
  spells: SpellCardTextFr,
  equipments: EquipmentCardTextFr,
  classNames: CharacterClassTextFr,
  abilityNames: AbilityTextFr,
  combatActions: CombatActionTextFr,
  classFeatureNames: ClassFeatureTextFr,
  speciesFeatureNames: SpeciesFeatureNameTextFr,
  featNames: FeatTextFr,
  select: FormsTextFr,
  timeUnits: TimeUnitTextFr,
};
