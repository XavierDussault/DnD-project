import CharacterFeatureText from "@/locales/interfaces/Character/CharacterFeatureText";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";

export const CharacterFeatureTextFr: CharacterFeatureText = {
  // General Features
  [ClassFeatureName.HIT_POINTS]: "Points de vie",
  [ClassFeatureName.PROFICIENCIES]: "Compétences",
  [ClassFeatureName.ABILITY_SCORE_IMPROVEMENT]: "Amélioration des aptitudes",
  [ClassFeatureName.EXTRA_ATTACK]: "Attaque supplémentaire",
  [ClassFeatureName.FIGHTING_STYLE]: "Style de combat",
  [ClassFeatureName.SUBCLASS]: "Sous-classe",

  // Barbarian Features
  [ClassFeatureName.RAGE]: "Rage",
  [ClassFeatureName.RECKLESS_ATTACK]: "Témérité",
  [ClassFeatureName.DANGER_SENSE]: "Sens du danger",
  [ClassFeatureName.FAST_MOVEMENT]: "Déplacement rapide",
  [ClassFeatureName.FERAL_INSTINCT]: "Instinct sauvage",
  [ClassFeatureName.BRUTAL_CRITICAL]: "Critique brutal",
  [ClassFeatureName.RELENTLESS_RAGE]: "Rage implacable",
  [ClassFeatureName.PERSISTENT_RAGE]: "Rage persistente",
  [ClassFeatureName.INDOMITABLE_MIGHT]: "Puissance intomptable",
  [ClassFeatureName.PRIMAL_CHAMPION]: "Champion primitif",

  // Bard Features
  [ClassFeatureName.BARDIC_INSPIRATION]: "Inspiration Bardique",
  [ClassFeatureName.JACK_OF_ALL_TRADES]: "Touche-à-tout",
  [ClassFeatureName.SONG_OF_REST]: "Chant reposant",
  [ClassFeatureName.FONT_OF_INSPIRATION]: "Source d'inspiration",
  [ClassFeatureName.COUNTERCHARM]: "Contre-charme",
  [ClassFeatureName.MAGICAL_SECRETS]: "Secrets magiques",
  [ClassFeatureName.SUPERIOR_INSPIRATION]: "Inspiration supérieure",

  // Cleric Features
  [ClassFeatureName.CHANNEL_DIVINITY]: "Canalisation d'énergie divine",
  [ClassFeatureName.TURN_UNDEAD]: "Renvoi des morts-vivants",
  [ClassFeatureName.DESTROY_UNDEAD]: "Détruire les morts-vivants",
  [ClassFeatureName.DIVINE_INTERVENTION]: "Intervention divine",

  // Druid Features
  [ClassFeatureName.DRUIDIC]: "Druidique",
  [ClassFeatureName.WILD_SHAPE]: "Forme sauvage",
  [ClassFeatureName.BEAST_SPELLS]: "Incantation animale",
  [ClassFeatureName.ARCHDRUID]: "Archidruide",

  // Fighter Features
  [ClassFeatureName.SECOND_WIND]: "Second souffle",
  [ClassFeatureName.ACTION_SURGE]: "Sursaut d'activité",
  [ClassFeatureName.INDOMITABLE]: "Indomptable",

  // Monk Features
  [ClassFeatureName.MARTIAL_ARTS]: "Arts martiaux",
  [ClassFeatureName.KI]: "Ki",
  [ClassFeatureName.UNARMORED_MOVEMENT]: "Déplacement sans armure",
  [ClassFeatureName.DEFLECT_MISSILES]: "Parade de projectiles",
  [ClassFeatureName.SLOW_FALL]: "Chute ralentie",
  [ClassFeatureName.STUNNING_STRIKE]: "Frappe étourdissante",
  [ClassFeatureName.KI_EMPOWERED_STRIKES]: "Frappe de Ki",
  [ClassFeatureName.STILLNESS_OF_MIND]: "Tranquillité d'esprit",
  [ClassFeatureName.PURITY_OF_BODY]: "Pureté du corps",
  [ClassFeatureName.TONGUE_OF_THE_SUN_AND_MOON]:
    "Langue du Soleil et de la Lune",
  [ClassFeatureName.DIAMOND_SOUL]: "Âme de diamant",
  [ClassFeatureName.EMPTY_BODY]: "Corps vide",
  [ClassFeatureName.PERFECT_SELF]: "Perfection",

  // Paladin Features
  [ClassFeatureName.DIVINE_SENSE]: "Sens divin",
  [ClassFeatureName.LAY_ON_HANDS]: "Imposition des mains",
  [ClassFeatureName.DIVINE_SMITE]: "Châtiment divin",
  [ClassFeatureName.DIVINE_HEALTH]: "Santé divine",
  [ClassFeatureName.AURA_OF_PROTECTION]: "Aura de protection",
  [ClassFeatureName.AURA_OF_COURAGE]: "Aura de courage",
  [ClassFeatureName.CLEANSING_TOUCH]: "Contact purifiant",

  // Ranger Features
  [ClassFeatureName.FAVORED_ENEMY]: "Ennemi juré",
  [ClassFeatureName.NATURAL_EXPLORER]: "Explorer-né",
  [ClassFeatureName.PRIMEVAL_AWARENESS]: "Vigilence primitive",
  [ClassFeatureName.LAND_STRIDE]: "Traversée des terrains",
  [ClassFeatureName.HIDE_IN_PLAIN_SIGHT]: "Camouflage naturel",
  [ClassFeatureName.VANISH]: "Disparition",
  [ClassFeatureName.FERAL_SENSES]: "Sens sauvages",
  [ClassFeatureName.FOE_SLAYER]: "Tueur d'ennemis",

  // Rogue Features
  [ClassFeatureName.SNEAK_ATTACK]: "Attaque sournoise",
  [ClassFeatureName.THIEVES_CANT]: "Langage des voleurs",
  [ClassFeatureName.CUNNING_ACTION]: "Ruse",
  [ClassFeatureName.UNCANNY_DODGE]: "Esquive instinctive",
  [ClassFeatureName.RELIABLE_TALENT]: "Talent",
  [ClassFeatureName.BLINDSENSE]: "Ouïe fine",
  [ClassFeatureName.SLIPPERY_MIND]: "Esprit impénétrable",
  [ClassFeatureName.ELUSIVE]: "Insaisissable",
  [ClassFeatureName.STROKE_OF_LUCK]: "Coup de chance",

  // Sorcerer Features
  [ClassFeatureName.FONT_OF_MAGIC]: "Source de magie",
  [ClassFeatureName.METAMAGIC]: "Métamagie",
  [ClassFeatureName.SORCEROUS_RESTORATION]: "Restoration du Sorcier",

  // Warlock Features
  [ClassFeatureName.PACT_MAGIC]: "Pacte magique",
  [ClassFeatureName.ELDRITCH_INVOCATIONS]: "Invocations occultes",
  [ClassFeatureName.PACT_BOON]: "Don du pacte",
  [ClassFeatureName.MYSTIC_ARCANUM]: "Arcanum mystique",
  [ClassFeatureName.ELDRITCH_MASTER]: "Maître de l'occulte",

  // Wizard Features
  [ClassFeatureName.ARCANE_RECOVERY]: "Restauration magique",
  [ClassFeatureName.SPELL_MASTERY]: "Maîtrise des sorts",
  [ClassFeatureName.SIGNATURE_SPELLS]: "Sorts signatures",

  // Shared Features
  [ClassFeatureName.UNARMORED_DEFENSE]: "Défense sans armure",
  [ClassFeatureName.SPELLCASTING]: "Incantations",
  [ClassFeatureName.TIMELESS_BODY]: "Jeunesse éternelle",
  [ClassFeatureName.RITUAL_CASTING]: "Lancement de rituel",
  [ClassFeatureName.EXPERTISE]: "Expertise",
  [ClassFeatureName.EVASION]: "Évasion",
};
