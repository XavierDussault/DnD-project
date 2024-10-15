import CharacterFeatureText from "@/locales/interfaces/Character/CharacterFeatureText";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";

export const CharacterFeatureTextEn: CharacterFeatureText = {
  // General Features
  [ClassFeatureName.HIT_POINTS]: ClassFeatureName.HIT_POINTS,
  [ClassFeatureName.PROFICIENCIES]: ClassFeatureName.PROFICIENCIES,
  [ClassFeatureName.ABILITY_SCORE_IMPROVEMENT]:
    ClassFeatureName.ABILITY_SCORE_IMPROVEMENT,
  [ClassFeatureName.EXTRA_ATTACK]: ClassFeatureName.EXTRA_ATTACK,
  [ClassFeatureName.FIGHTING_STYLE]: ClassFeatureName.FIGHTING_STYLE,
  [ClassFeatureName.SUBCLASS]: ClassFeatureName.SUBCLASS,

  // Barbarian Features
  [ClassFeatureName.RAGE]: ClassFeatureName.RAGE,
  [ClassFeatureName.RECKLESS_ATTACK]: ClassFeatureName.RECKLESS_ATTACK,
  [ClassFeatureName.DANGER_SENSE]: ClassFeatureName.DANGER_SENSE,
  [ClassFeatureName.FAST_MOVEMENT]: ClassFeatureName.FAST_MOVEMENT,
  [ClassFeatureName.FERAL_INSTINCT]: ClassFeatureName.FERAL_INSTINCT,
  [ClassFeatureName.BRUTAL_CRITICAL]: ClassFeatureName.BRUTAL_CRITICAL,
  [ClassFeatureName.RELENTLESS_RAGE]: ClassFeatureName.RELENTLESS_RAGE,
  [ClassFeatureName.PERSISTENT_RAGE]: ClassFeatureName.PERSISTENT_RAGE,
  [ClassFeatureName.INDOMITABLE_MIGHT]: ClassFeatureName.INDOMITABLE_MIGHT,
  [ClassFeatureName.PRIMAL_CHAMPION]: ClassFeatureName.PRIMAL_CHAMPION,

  // Bard Features
  [ClassFeatureName.BARDIC_INSPIRATION]: ClassFeatureName.BARDIC_INSPIRATION,
  [ClassFeatureName.JACK_OF_ALL_TRADES]: ClassFeatureName.JACK_OF_ALL_TRADES,
  [ClassFeatureName.SONG_OF_REST]: ClassFeatureName.SONG_OF_REST,
  [ClassFeatureName.FONT_OF_INSPIRATION]: ClassFeatureName.FONT_OF_INSPIRATION,
  [ClassFeatureName.COUNTERCHARM]: ClassFeatureName.COUNTERCHARM,
  [ClassFeatureName.MAGICAL_SECRETS]: ClassFeatureName.MAGICAL_SECRETS,
  [ClassFeatureName.SUPERIOR_INSPIRATION]:
    ClassFeatureName.SUPERIOR_INSPIRATION,

  // Cleric Features
  [ClassFeatureName.CHANNEL_DIVINITY]: ClassFeatureName.CHANNEL_DIVINITY,
  [ClassFeatureName.TURN_UNDEAD]: ClassFeatureName.TURN_UNDEAD,
  [ClassFeatureName.DESTROY_UNDEAD]: ClassFeatureName.DESTROY_UNDEAD,
  [ClassFeatureName.DIVINE_INTERVENTION]: ClassFeatureName.DIVINE_INTERVENTION,

  // Druid Features
  [ClassFeatureName.DRUIDIC]: ClassFeatureName.DRUIDIC,
  [ClassFeatureName.WILD_SHAPE]: ClassFeatureName.WILD_SHAPE,
  [ClassFeatureName.BEAST_SPELLS]: ClassFeatureName.BEAST_SPELLS,
  [ClassFeatureName.ARCHDRUID]: ClassFeatureName.ARCHDRUID,

  // Fighter Features
  [ClassFeatureName.SECOND_WIND]: ClassFeatureName.SECOND_WIND,
  [ClassFeatureName.ACTION_SURGE]: ClassFeatureName.ACTION_SURGE,
  [ClassFeatureName.INDOMITABLE]: ClassFeatureName.INDOMITABLE,

  // Monk Features
  [ClassFeatureName.MARTIAL_ARTS]: ClassFeatureName.MARTIAL_ARTS,
  [ClassFeatureName.KI]: ClassFeatureName.KI,
  [ClassFeatureName.UNARMORED_MOVEMENT]: ClassFeatureName.UNARMORED_MOVEMENT,
  [ClassFeatureName.FLURRY_OF_BLOWS]: ClassFeatureName.FLURRY_OF_BLOWS,
  [ClassFeatureName.PATIENT_DEFENSE]: ClassFeatureName.PATIENT_DEFENSE,
  [ClassFeatureName.STEP_OF_THE_WIND]: ClassFeatureName.STEP_OF_THE_WIND,
  [ClassFeatureName.DEFLECT_MISSILES]: ClassFeatureName.DEFLECT_MISSILES,
  [ClassFeatureName.SLOW_FALL]: ClassFeatureName.SLOW_FALL,
  [ClassFeatureName.STUNNING_STRIKE]: ClassFeatureName.STUNNING_STRIKE,
  [ClassFeatureName.KI_EMPOWERED_STRIKES]:
    ClassFeatureName.KI_EMPOWERED_STRIKES,
  [ClassFeatureName.STILLNESS_OF_MIND]: ClassFeatureName.STILLNESS_OF_MIND,
  [ClassFeatureName.PURITY_OF_BODY]: ClassFeatureName.PURITY_OF_BODY,
  [ClassFeatureName.TONGUE_OF_THE_SUN_AND_MOON]:
    ClassFeatureName.TONGUE_OF_THE_SUN_AND_MOON,
  [ClassFeatureName.DIAMOND_SOUL]: ClassFeatureName.DIAMOND_SOUL,
  [ClassFeatureName.EMPTY_BODY]: ClassFeatureName.EMPTY_BODY,
  [ClassFeatureName.PERFECT_SELF]: ClassFeatureName.PERFECT_SELF,

  // Paladin Features
  [ClassFeatureName.DIVINE_SENSE]: ClassFeatureName.DIVINE_SENSE,
  [ClassFeatureName.LAY_ON_HANDS]: ClassFeatureName.LAY_ON_HANDS,
  [ClassFeatureName.DIVINE_SMITE]: ClassFeatureName.DIVINE_SMITE,
  [ClassFeatureName.DIVINE_HEALTH]: ClassFeatureName.DIVINE_HEALTH,
  [ClassFeatureName.AURA_OF_PROTECTION]: ClassFeatureName.AURA_OF_PROTECTION,
  [ClassFeatureName.AURA_OF_COURAGE]: ClassFeatureName.AURA_OF_COURAGE,
  [ClassFeatureName.CLEANSING_TOUCH]: ClassFeatureName.CLEANSING_TOUCH,

  // Ranger Features
  [ClassFeatureName.FAVORED_ENEMY]: ClassFeatureName.FAVORED_ENEMY,
  [ClassFeatureName.NATURAL_EXPLORER]: ClassFeatureName.NATURAL_EXPLORER,
  [ClassFeatureName.PRIMEVAL_AWARENESS]: ClassFeatureName.PRIMEVAL_AWARENESS,
  [ClassFeatureName.LAND_STRIDE]: ClassFeatureName.LAND_STRIDE,
  [ClassFeatureName.HIDE_IN_PLAIN_SIGHT]: ClassFeatureName.HIDE_IN_PLAIN_SIGHT,
  [ClassFeatureName.VANISH]: ClassFeatureName.VANISH,
  [ClassFeatureName.FERAL_SENSES]: ClassFeatureName.FERAL_SENSES,
  [ClassFeatureName.FOE_SLAYER]: ClassFeatureName.FOE_SLAYER,

  // Rogue Features
  [ClassFeatureName.SNEAK_ATTACK]: ClassFeatureName.SNEAK_ATTACK,
  [ClassFeatureName.THIEVES_CANT]: ClassFeatureName.THIEVES_CANT,
  [ClassFeatureName.CUNNING_ACTION]: ClassFeatureName.CUNNING_ACTION,
  [ClassFeatureName.UNCANNY_DODGE]: ClassFeatureName.UNCANNY_DODGE,
  [ClassFeatureName.RELIABLE_TALENT]: ClassFeatureName.RELIABLE_TALENT,
  [ClassFeatureName.BLINDSENSE]: ClassFeatureName.BLINDSENSE,
  [ClassFeatureName.SLIPPERY_MIND]: ClassFeatureName.SLIPPERY_MIND,
  [ClassFeatureName.ELUSIVE]: ClassFeatureName.ELUSIVE,
  [ClassFeatureName.STROKE_OF_LUCK]: ClassFeatureName.STROKE_OF_LUCK,

  // Sorcerer Features
  [ClassFeatureName.FONT_OF_MAGIC]: ClassFeatureName.FONT_OF_MAGIC,
  [ClassFeatureName.METAMAGIC]: ClassFeatureName.METAMAGIC,
  [ClassFeatureName.SORCEROUS_RESTORATION]:
    ClassFeatureName.SORCEROUS_RESTORATION,

  // Warlock Features
  [ClassFeatureName.PACT_MAGIC]: ClassFeatureName.PACT_MAGIC,
  [ClassFeatureName.ELDRITCH_INVOCATIONS]:
    ClassFeatureName.ELDRITCH_INVOCATIONS,
  [ClassFeatureName.PACT_BOON]: ClassFeatureName.PACT_BOON,
  [ClassFeatureName.MYSTIC_ARCANUM]: ClassFeatureName.MYSTIC_ARCANUM,
  [ClassFeatureName.ELDRITCH_MASTER]: ClassFeatureName.ELDRITCH_MASTER,

  // Wizard Features
  [ClassFeatureName.ARCANE_RECOVERY]: ClassFeatureName.ARCANE_RECOVERY,
  [ClassFeatureName.SPELL_MASTERY]: ClassFeatureName.SPELL_MASTERY,
  [ClassFeatureName.SIGNATURE_SPELLS]: ClassFeatureName.SIGNATURE_SPELLS,

  // Shared Features
  [ClassFeatureName.UNARMORED_DEFENSE]: ClassFeatureName.UNARMORED_DEFENSE,
  [ClassFeatureName.SPELLCASTING]: ClassFeatureName.SPELLCASTING,
  [ClassFeatureName.TIMELESS_BODY]: ClassFeatureName.TIMELESS_BODY,
  [ClassFeatureName.RITUAL_CASTING]: ClassFeatureName.RITUAL_CASTING,
  [ClassFeatureName.EXPERTISE]: ClassFeatureName.EXPERTISE,
  [ClassFeatureName.EVASION]: ClassFeatureName.EVASION,
};
