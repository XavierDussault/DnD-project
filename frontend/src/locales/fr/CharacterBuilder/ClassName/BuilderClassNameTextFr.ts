import BuilderClassNameText from "@/locales/interfaces/CharacterBuilder/ClassName/BuilderClassNameText";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { AbilityTextFr } from "../../Character/AbilityTextFr";
import { CharacterClassTextFr } from "../../Character/CharacterClassTextFr";
import { CharacterSubClassTextFr } from "../../Character/CharacterSubClassTextFr";
import { DamageTypeTextFr } from "../../Character/DamageTypeTextFr";
import { EldritchInvocationFr } from "../../Character/EldritchInvocationTextFr";
import { FeatTextFr } from "../../Character/FeatTextFr";
import { FourElementsDisciplineTextFr } from "../../Character/FourElementsDisciplineTextFr";
import { HunterFeatsTextFr } from "../../Character/HunterFeatsTextFr";
import { LanguageTextFr } from "../../Character/LanguageTextFr";
import { ManeuverTextFr } from "../../Character/ManeuverTextFr";
import { MetamagicTextFr } from "../../Character/MetamagicTextFr";
import { PactBoonTextFr } from "../../Character/PactBoonTextFr";
import { SkillNameTextFr } from "../../Character/SkillNameTextFr";
import { SpellTextFr } from "../../Character/SpellTextFr";
import { TerrainTextFr } from "../../Character/TerrainTextFr";
import { TotemAnimalTextFr } from "../../Character/TotemAnimalTextFr";
import { EnemyTypeTextFr } from "../../Enemy/EnemyTypeTextFr";
import { HumanoidRaceTextFr } from "../../Enemy/HumanoidRaceTextFr";
import { ArmorTextFr } from "../Equipment/ArmorTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";
import { ClassModalTextFr } from "./ClassModalTextFr";
import { ManageHpModalTextFr } from "./ManageHpModalTextFr";
import { ManageXpModalTextFr } from "./ManageXpModalTextFr";
import { SpellManagementTextFr } from "./SpellManagement/SpellManagementTextFr";

export const BuilderClassNameTextFr: BuilderClassNameText = {
  title: "Choisir une classe",
  coreRules: "Règles de base",
  legacy: "Règles de base 2014",
  otherSource: "Autre source",
  characterLevel: "Niveau du personnage",
  manageXp: "Gérer l'XP",
  milestoneAdvancement: "Avancement par étape",
  maxHitPoints: "Max points vie",
  hitDice: "Dés de vie",
  manageHp: "Gérer les PVs",
  tabs: { classFeatures: "Aptitudes de classe", spells: "Sorts" },
  level: "Niveau",
  availableLater: "Disponible à plus haut niveaux",
  classAdded: "Classe ajoutée",
  classRemoved: "Classe retirée",
  proficiencies: {
    armor: ArmorTextFr,
    weapons: WeaponsTextFr,
    tools: ToolsTextFr,
    ability: AbilityTextFr,
    skills: SkillNameTextFr,
  },
  classModal: ClassModalTextFr,
  xpModal: ManageXpModalTextFr,
  hpModal: ManageHpModalTextFr,
  removeClassModal: {
    title: "Retirer la classe",
    message: [
      "Êtes-vous sûr de vouloir supprimer tous vos niveaux dans cette classe?",
      "Vos points de vie seront réduits du montant fixe et les choix d'aptitude de classe que vous avez faits pour les niveaux supérieurs seront perdus.",
      "Votre total d'XP sera diminué pour correspondre à votre nouveau niveau.",
    ],
  },

  classNames: CharacterClassTextFr,
  subclasses: CharacterSubClassTextFr,
  favoredTerrain: TerrainTextFr,
  favoredEnemy: EnemyTypeTextFr,
  languages: LanguageTextFr,
  skills: SkillNameTextFr,
  feats: FeatTextFr,
  tools: ToolsTextFr,
  damageType: DamageTypeTextFr,
  abilityScores: AbilityTextFr,
  humanoid: HumanoidRaceTextFr,
  metamagic: MetamagicTextFr,
  pactBoon: PactBoonTextFr,
  eldritchInvocation: EldritchInvocationFr,
  elementDiscipline: FourElementsDisciplineTextFr,
  [ClassFeatureName.ABILITY_SCORE_IMPROVEMENT]: {
    [ClassFeatureName.ABILITY_SCORE_IMPROVEMENT]: "Amélioration des attributs",
    [SpeciesFeatureName.FEAT]: "Dons",
  },
  hunterFeats: HunterFeatsTextFr,
  maneuver: ManeuverTextFr,
  totemAnimal: TotemAnimalTextFr,
  spell: SpellTextFr,
  spellManagement: SpellManagementTextFr,
  explanations: [
    {
      title: "Choisissez votre classe",
      paragraphs: [
        {
          content: [
            "Commencez par choisir une classe pour votre personnage. Chaque aventurier est un membre d’une classe. La classe décrit sommairement la vocation d’un personnage, les talents spéciaux qu’il possède et les tactiques qu’il est plus susceptible d’employer lorsqu’il explore un donjon, combat des monstres ou engage une négociation tendue.",
          ],
        },
        {
          content: [
            "Votre personnage reçoit un certain nombre d’avantages de la classe choisie. Ces fonctionnalités sont des capacités (comme lancer des sorts) qui distinguent votre personnage des membres d’autres classes. Vous gagnez également un certain nombre de compétences: armes, habiletés, jet de sauvegarde, et parfois des outils. Vos compétences définissent beaucoup de choses que votre personnage peut faire particulièrement bien, de l’utilisation de certaines armes à la déclaration d’un mensonge convaincant.",
          ],
        },
      ],
    },
    {
      title: "Multiclasse",
      paragraphs: [
        {
          content: [
            "Les aventuriers avancent parfois dans plus d’une classe. Un Roublard peut changer de direction dans la vie et prêter le serment d’un Paladin, un Barbare peut découvrir une capacité magique latente et s’adonner à la classe Sorcier tout en continuant à progresser en tant que Barbare.",
          ],
        },
        {
          content: [
            "Les règles optionnelles pour combiner des classes de cette façon sont appelées Multiclasse.",
          ],
        },
      ],
    },
  ],
};
