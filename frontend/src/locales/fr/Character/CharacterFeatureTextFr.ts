import CharacterFeatureText from "@/locales/interfaces/Character/CharacterFeatureText";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";

export const CharacterFeatureTextFr: CharacterFeatureText = {
  // General Features
  [ClassFeatureName.HIT_POINTS]: "Points de vie",
  [ClassFeatureName.PROFICIENCIES]: "Compétences",
  [ClassFeatureName.ABILITY_SCORE_IMPROVEMENT]:
    "Amélioration des scores d'aptitude",
  [ClassFeatureName.EXTRA_ATTACK]: "Attaque supplémentaire",
  [ClassFeatureName.FIGHTING_STYLE]: "Style de combat",
  [ClassFeatureName.SUBCLASS]: "Sous-classe",

  // Barbarian Features
  [ClassFeatureName.RAGE]: "Rage",
  [ClassFeatureName.RECKLESS_ATTACK]: "Attaque imprudente",
  [ClassFeatureName.DANGER_SENSE]: "Sens du danger",
  [ClassFeatureName.FAST_MOVEMENT]: "Déplacement rapide",
  [ClassFeatureName.FERAL_INSTINCT]: "Instinct sauvage",
  [ClassFeatureName.BRUTAL_CRITICAL]: "Critique brutal",
  [ClassFeatureName.RELENTLESS_RAGE]: "Rage implacable",
  [ClassFeatureName.PERSISTENT_RAGE]: "Rage persistente",
  [ClassFeatureName.INDOMITABLE_MIGHT]: "Force intomptable",
  [ClassFeatureName.PRIMAL_CHAMPION]: "Champion primitif",

  // Bard Features
  [ClassFeatureName.BARDIC_INSPIRATION]: "Inspiration Bardique",
  [ClassFeatureName.JACK_OF_ALL_TRADES]: "Touche-à-tout",
  [ClassFeatureName.SONG_OF_REST]: "Chant de repos",
  [ClassFeatureName.FONT_OF_INSPIRATION]: "Source d'inspiration",
  [ClassFeatureName.COUNTERCHARM]: "Contre-charme",
  [ClassFeatureName.MAGICAL_SECRETS]: "Secrets magiques",
  [ClassFeatureName.SUPERIOR_INSPIRATION]: "Inspiration supérieure",

  // Cleric Features
  [ClassFeatureName.CHANNEL_DIVINITY]: "Canaliser la divinité",
  [ClassFeatureName.TURN_UNDEAD]: "Repousser les morts-vivants",
  [ClassFeatureName.DESTROY_UNDEAD]: "Détruire les morts-vivants",
  [ClassFeatureName.DIVINE_INTERVENTION]: "Intervention divine",

  // Druid Features
  [ClassFeatureName.DRUIDIC]: "Druidique",
  [ClassFeatureName.WILD_SHAPE]: "Forme sauvage",
  [ClassFeatureName.BEAST_SPELLS]: "Sorts de bête",
  [ClassFeatureName.ARCHDRUID]: "Archidruide",

  // Fighter Features
  [ClassFeatureName.SECOND_WIND]: "Second souffle",
  [ClassFeatureName.ACTION_SURGE]: "Poussée d'action",
  [ClassFeatureName.INDOMITABLE]: "Indomptable",

  // Monk Features
  [ClassFeatureName.MARTIAL_ARTS]: "Arts martiaux",
  [ClassFeatureName.KI]: "Ki",
  [ClassFeatureName.UNARMORED_MOVEMENT]: "Déplacement sans armure",
  [ClassFeatureName.FLURRY_OF_BLOWS]: "Rafale de coups",
  [ClassFeatureName.PATIENT_DEFENSE]: "Défense passive",
  [ClassFeatureName.STEP_OF_THE_WIND]: "Pas du vent",
  [ClassFeatureName.DEFLECT_MISSILES]: "Dévier les missiles",
  [ClassFeatureName.SLOW_FALL]: "Chute lente",
  [ClassFeatureName.STUNNING_STRIKE]: "Frappe surprenante",
  [ClassFeatureName.KI_EMPOWERED_STRIKES]: "Frappes de Ki",
  [ClassFeatureName.STILLNESS_OF_MIND]: "Tranquillité d'esprit",
  [ClassFeatureName.PURITY_OF_BODY]: "Pureté du corps",
  [ClassFeatureName.TONGUE_OF_THE_SUN_AND_MOON]:
    "Langue du Soleil et de la Lune",
  [ClassFeatureName.DIAMOND_SOUL]: "Âme de diamant",
  [ClassFeatureName.EMPTY_BODY]: "Corps vide",
  [ClassFeatureName.PERFECT_SELF]: "Moi parfait",

  // Paladin Features
  [ClassFeatureName.DIVINE_SENSE]: "Sens divin",
  [ClassFeatureName.LAY_ON_HANDS]: "Imposition des mains",
  [ClassFeatureName.DIVINE_SMITE]: "Coup divin",
  [ClassFeatureName.DIVINE_HEALTH]: "Santé divine",
  [ClassFeatureName.AURA_OF_PROTECTION]: "Aura de protection",
  [ClassFeatureName.AURA_OF_COURAGE]: "Aura de courage",
  [ClassFeatureName.CLEANSING_TOUCH]: "Touché purifiant",

  // Ranger Features
  [ClassFeatureName.FAVORED_ENEMY]: "Ennemi favori",
  [ClassFeatureName.NATURAL_EXPLORER]: "Explorer naturel",
  [ClassFeatureName.PRIMEVAL_AWARENESS]: "Conscience primitive",
  [ClassFeatureName.LAND_STRIDE]: "Pas de la Terre",
  [ClassFeatureName.HIDE_IN_PLAIN_SIGHT]: "Caché en pleine vue",
  [ClassFeatureName.VANISH]: "Disparaître",
  [ClassFeatureName.FERAL_SENSES]: "Sens sauvages",
  [ClassFeatureName.FOE_SLAYER]: "Tueur d'ennemis",

  // Rogue Features
  [ClassFeatureName.SNEAK_ATTACK]: "Attaque surprise",
  [ClassFeatureName.THIEVES_CANT]: "Langage des voleurs",
  [ClassFeatureName.CUNNING_ACTION]: "Action rusée",
  [ClassFeatureName.UNCANNY_DODGE]: "Esquive étonnante",
  [ClassFeatureName.RELIABLE_TALENT]: "Talent fiable",
  [ClassFeatureName.BLINDSENSE]: "Sens aveugle",
  [ClassFeatureName.SLIPPERY_MIND]: "Esprit fuyant",
  [ClassFeatureName.ELUSIVE]: "Insaisissable",
  [ClassFeatureName.STROKE_OF_LUCK]: "Coup de chance",

  // Sorcerer Features
  [ClassFeatureName.FONT_OF_MAGIC]: "Source de magie",
  [ClassFeatureName.METAMAGIC]: "Métamagie",
  [ClassFeatureName.SORCEROUS_RESTORATION]: "Restoration Sorcielle",

  // Warlock Features
  [ClassFeatureName.PACT_MAGIC]: "Pact magique",
  [ClassFeatureName.ELDRITCH_INVOCATIONS]: "Invocation d'Eldritch",
  [ClassFeatureName.PACT_BOON]: "Don du pacte",
  [ClassFeatureName.MYSTIC_ARCANUM]: "Arcane mystique",
  [ClassFeatureName.ELDRITCH_MASTER]: "Maître d'Eldritch",

  // Wizard Features
  [ClassFeatureName.ARCANE_RECOVERY]: "Récupération d'arcanes",
  [ClassFeatureName.SPELL_MASTERY]: "Maîtrise des sorts",
  [ClassFeatureName.SIGNATURE_SPELLS]: "Sorts signatures",

  // Shared Features
  [ClassFeatureName.UNARMORED_DEFENSE]: "Défense sans armure",
  [ClassFeatureName.SPELLCASTING]: "Lancement de sorts",
  [ClassFeatureName.TIMELESS_BODY]: "Corps intemporel",
  [ClassFeatureName.RITUAL_CASTING]: "Lancement de rituel",
  [ClassFeatureName.EXPERTISE]: "Expertise",
  [ClassFeatureName.EVASION]: "Évasion",
};
