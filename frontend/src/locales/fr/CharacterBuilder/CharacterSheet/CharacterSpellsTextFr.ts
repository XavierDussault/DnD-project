import CharacterSpellsText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSpellsText";
import { AbilityTextFr } from "../../Character/AbilityTextFr";
import { CharacterClassTextFr } from "../../Character/CharacterClassTextFr";
import { CharacterSubClassTextFr } from "../../Character/CharacterSubClassTextFr";
import { DamageTypeTextFr } from "../../Character/DamageTypeTextFr";
import { TimeUnitTextFr } from "../../Character/TimeUnitTextFr";
import { SpellCardTextFr } from "../ClassName/SpellManagement/SpellCardTextFr";
import { ArmorCategoryTextFr } from "../Equipment/ArmorCategoryTextFr";
import { EquipmentNameTextFr } from "../Equipment/EquipmentNameTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";

export const CharacterSpellsTextFr: CharacterSpellsText = {
  spells: "Sorts",
  all: "Tout",
  slots: "Emplacements",
  pact: "Pacte",
  spellSlots: "Emplacements de sorts",
  pactMagic: "Pacte magique",
  manageSpells: "Gérer les sorts",
  modifier: "Modificateur",
  spellAttack: "Attaque de sort",
  saveDc: "DC de sauvegarde",
  searchLabel: "Recherche",
  searchPlaceholder: "Rechercher...",
  atWill: "À volonté",
  ritual: "Rituel",
  ki: "Ki",
  cast: "Lancer",
  count: "Nombre",
  targets: "Cibles",
  extendedDuration: "D. ext. : (voir description)",
  charges: "Charges",
  feet: "pi.",
  table: {
    name: "Nom",
    time: "Temps",
    range: "Portée",
    hitAndDc: "Toucher/DC",
    effect: "Effet",
    notes: "Notes",
    noSpellsForLevel: "Aucun sort ne correspond au filtre actuel",
  },
  emptyData: {
    title: "Aucun sort disponible",
    description:
      "Les sorts qui apparaissent pour votre personnage sont obtenus par les aptitudes de classe, de traits d'espèce, de dons ou d'objets.",
  },
  emptySlideoverData: {
    title: "Aucune classe de lancement de sorts disponible",
    description:
      "Vous n'avez pas de sorts ou de pacte magique à gérer. Les sorts qui apparaissent pour votre personnage ont été obtenus par d'autres caractéristiques de classe, traits d'espèce, exploits ou objets.",
  },
  spellCard: SpellCardTextFr,
  classes: { ...CharacterClassTextFr, ...CharacterSubClassTextFr },
  timeUnits: TimeUnitTextFr,
  damageTypes: DamageTypeTextFr,
  equipmentNames: {
    ...EquipmentNameTextFr,
    ...ArmorCategoryTextFr,
    ...WeaponsTextFr,
    ...ToolsTextFr,
  },
  abilityNames: AbilityTextFr,
};
