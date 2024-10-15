import { ClassFeatureName } from "~dtos/enums/class-feature-name";

export default interface CharacterFeatureText {
  // General Features
  [ClassFeatureName.HIT_POINTS]: string;
  [ClassFeatureName.PROFICIENCIES]: string;
  [ClassFeatureName.ABILITY_SCORE_IMPROVEMENT]: string;
  [ClassFeatureName.EXTRA_ATTACK]: string;
  [ClassFeatureName.FIGHTING_STYLE]: string;
  [ClassFeatureName.SUBCLASS]: string;

  // Barbarian Features
  [ClassFeatureName.RAGE]: string;
  [ClassFeatureName.RECKLESS_ATTACK]: string;
  [ClassFeatureName.DANGER_SENSE]: string;
  [ClassFeatureName.FAST_MOVEMENT]: string;
  [ClassFeatureName.FERAL_INSTINCT]: string;
  [ClassFeatureName.BRUTAL_CRITICAL]: string;
  [ClassFeatureName.RELENTLESS_RAGE]: string;
  [ClassFeatureName.PERSISTENT_RAGE]: string;
  [ClassFeatureName.INDOMITABLE_MIGHT]: string;
  [ClassFeatureName.PRIMAL_CHAMPION]: string;

  // Bard Features
  [ClassFeatureName.BARDIC_INSPIRATION]: string;
  [ClassFeatureName.JACK_OF_ALL_TRADES]: string;
  [ClassFeatureName.SONG_OF_REST]: string;
  [ClassFeatureName.FONT_OF_INSPIRATION]: string;
  [ClassFeatureName.COUNTERCHARM]: string;
  [ClassFeatureName.MAGICAL_SECRETS]: string;
  [ClassFeatureName.SUPERIOR_INSPIRATION]: string;

  // Cleric Features
  [ClassFeatureName.CHANNEL_DIVINITY]: string;
  [ClassFeatureName.TURN_UNDEAD]: string;
  [ClassFeatureName.DESTROY_UNDEAD]: string;
  [ClassFeatureName.DIVINE_INTERVENTION]: string;

  // Druid Features
  [ClassFeatureName.DRUIDIC]: string;
  [ClassFeatureName.WILD_SHAPE]: string;
  [ClassFeatureName.BEAST_SPELLS]: string;
  [ClassFeatureName.ARCHDRUID]: string;

  // Fighter Features
  [ClassFeatureName.SECOND_WIND]: string;
  [ClassFeatureName.ACTION_SURGE]: string;
  [ClassFeatureName.INDOMITABLE]: string;

  // Monk Features
  [ClassFeatureName.MARTIAL_ARTS]: string;
  [ClassFeatureName.KI]: string;
  [ClassFeatureName.UNARMORED_MOVEMENT]: string;
  [ClassFeatureName.FLURRY_OF_BLOWS]: string;
  [ClassFeatureName.PATIENT_DEFENSE]: string;
  [ClassFeatureName.STEP_OF_THE_WIND]: string;
  [ClassFeatureName.DEFLECT_MISSILES]: string;
  [ClassFeatureName.SLOW_FALL]: string;
  [ClassFeatureName.STUNNING_STRIKE]: string;
  [ClassFeatureName.KI_EMPOWERED_STRIKES]: string;
  [ClassFeatureName.STILLNESS_OF_MIND]: string;
  [ClassFeatureName.PURITY_OF_BODY]: string;
  [ClassFeatureName.TONGUE_OF_THE_SUN_AND_MOON]: string;
  [ClassFeatureName.DIAMOND_SOUL]: string;
  [ClassFeatureName.EMPTY_BODY]: string;
  [ClassFeatureName.PERFECT_SELF]: string;

  // Paladin Features
  [ClassFeatureName.DIVINE_SENSE]: string;
  [ClassFeatureName.LAY_ON_HANDS]: string;
  [ClassFeatureName.DIVINE_SMITE]: string;
  [ClassFeatureName.DIVINE_HEALTH]: string;
  [ClassFeatureName.AURA_OF_PROTECTION]: string;
  [ClassFeatureName.AURA_OF_COURAGE]: string;
  [ClassFeatureName.CLEANSING_TOUCH]: string;

  // Ranger Features
  [ClassFeatureName.FAVORED_ENEMY]: string;
  [ClassFeatureName.NATURAL_EXPLORER]: string;
  [ClassFeatureName.PRIMEVAL_AWARENESS]: string;
  [ClassFeatureName.LAND_STRIDE]: string;
  [ClassFeatureName.HIDE_IN_PLAIN_SIGHT]: string;
  [ClassFeatureName.VANISH]: string;
  [ClassFeatureName.FERAL_SENSES]: string;
  [ClassFeatureName.FOE_SLAYER]: string;

  // Rogue Features
  [ClassFeatureName.SNEAK_ATTACK]: string;
  [ClassFeatureName.THIEVES_CANT]: string;
  [ClassFeatureName.CUNNING_ACTION]: string;
  [ClassFeatureName.UNCANNY_DODGE]: string;
  [ClassFeatureName.RELIABLE_TALENT]: string;
  [ClassFeatureName.BLINDSENSE]: string;
  [ClassFeatureName.SLIPPERY_MIND]: string;
  [ClassFeatureName.ELUSIVE]: string;
  [ClassFeatureName.STROKE_OF_LUCK]: string;

  // Sorcerer Features
  [ClassFeatureName.FONT_OF_MAGIC]: string;
  [ClassFeatureName.METAMAGIC]: string;
  [ClassFeatureName.SORCEROUS_RESTORATION]: string;

  // Warlock Features
  [ClassFeatureName.PACT_MAGIC]: string;
  [ClassFeatureName.ELDRITCH_INVOCATIONS]: string;
  [ClassFeatureName.PACT_BOON]: string;
  [ClassFeatureName.MYSTIC_ARCANUM]: string;
  [ClassFeatureName.ELDRITCH_MASTER]: string;

  // Wizard Features
  [ClassFeatureName.ARCANE_RECOVERY]: string;
  [ClassFeatureName.SPELL_MASTERY]: string;
  [ClassFeatureName.SIGNATURE_SPELLS]: string;

  // Shared Features
  [ClassFeatureName.UNARMORED_DEFENSE]: string;
  [ClassFeatureName.SPELLCASTING]: string;
  [ClassFeatureName.TIMELESS_BODY]: string;
  [ClassFeatureName.RITUAL_CASTING]: string;
  [ClassFeatureName.EXPERTISE]: string;
  [ClassFeatureName.EVASION]: string;
}
