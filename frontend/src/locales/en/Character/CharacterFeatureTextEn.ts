import CharacterFeatureText from "@/locales/interfaces/Character/CharacterFeatureText";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";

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

  // Subclass Features
  [SubClassFeatureName.BONUS_PROFICIENCIES]:
    SubClassFeatureName.BONUS_PROFICIENCIES,
  [SubClassFeatureName.BONUS_CANTRIP]: SubClassFeatureName.BONUS_CANTRIP,
  [SubClassFeatureName.TOUCH_OF_DEATH]: SubClassFeatureName.TOUCH_OF_DEATH,
  [SubClassFeatureName.CLOAK_OF_SHADOWS]: SubClassFeatureName.CLOAK_OF_SHADOWS,
  [SubClassFeatureName.PSIONIC_POWER]: SubClassFeatureName.PSIONIC_POWER,
  [SubClassFeatureName.PSYCHIC_BLADE]: SubClassFeatureName.PSYCHIC_BLADE,
  [SubClassFeatureName.TOOL_PROCICIENCY]: SubClassFeatureName.TOOL_PROCICIENCY,
  [SubClassFeatureName.ALCHEMIST_SPELLS]: SubClassFeatureName.ALCHEMIST_SPELLS,
  [SubClassFeatureName.EXPERIMENTAL_ELIXIR]:
    SubClassFeatureName.EXPERIMENTAL_ELIXIR,
  [SubClassFeatureName.ALCHEMICAL_SAVANT]:
    SubClassFeatureName.ALCHEMICAL_SAVANT,
  [SubClassFeatureName.RESTORATIVE_REAGENTS]:
    SubClassFeatureName.RESTORATIVE_REAGENTS,
  [SubClassFeatureName.CHEMICAL_MASTERY]: SubClassFeatureName.CHEMICAL_MASTERY,
  [SubClassFeatureName.TOOLS_OF_THE_TRADE]:
    SubClassFeatureName.TOOLS_OF_THE_TRADE,
  [SubClassFeatureName.ARMORER_SPELLS]: SubClassFeatureName.ARMORER_SPELLS,
  [SubClassFeatureName.ARCANE_ARMOR]: SubClassFeatureName.ARCANE_ARMOR,
  [SubClassFeatureName.ARMOR_MODEL]: SubClassFeatureName.ARMOR_MODEL,
  [SubClassFeatureName.ARMOR_MODIFICATIONS]:
    SubClassFeatureName.ARMOR_MODIFICATIONS,
  [SubClassFeatureName.PERFECTED_ARMOR]: SubClassFeatureName.PERFECTED_ARMOR,
  [SubClassFeatureName.ARTILLERIST_SPELLS]:
    SubClassFeatureName.ARTILLERIST_SPELLS,
  [SubClassFeatureName.ELDRICH_CANNON]: SubClassFeatureName.ELDRICH_CANNON,
  [SubClassFeatureName.ARCANE_FIREARM]: SubClassFeatureName.ARCANE_FIREARM,
  [SubClassFeatureName.EXPLOSIVE_CANNNON]:
    SubClassFeatureName.EXPLOSIVE_CANNNON,
  [SubClassFeatureName.FORTIFIED_POSITION]:
    SubClassFeatureName.FORTIFIED_POSITION,
  [SubClassFeatureName.BATTLE_SMITH_SPELLS]:
    SubClassFeatureName.BATTLE_SMITH_SPELLS,
  [SubClassFeatureName.BATTLE_READY]: SubClassFeatureName.BATTLE_READY,
  [SubClassFeatureName.STEEL_DEFENDER]: SubClassFeatureName.STEEL_DEFENDER,
  [SubClassFeatureName.ARCANE_JOLT]: SubClassFeatureName.ARCANE_JOLT,
  [SubClassFeatureName.IMPROVED_DEFENDER]:
    SubClassFeatureName.IMPROVED_DEFENDER,
  [SubClassFeatureName.ANCESTRAL_PROTECTORS]:
    SubClassFeatureName.ANCESTRAL_PROTECTORS,
  [SubClassFeatureName.SPIRIT_SHIELD]: SubClassFeatureName.SPIRIT_SHIELD,
  [SubClassFeatureName.CONSULT_THE_SPIRITS]:
    SubClassFeatureName.CONSULT_THE_SPIRITS,
  [SubClassFeatureName.VENGEFUL_ANCESTORS]:
    SubClassFeatureName.VENGEFUL_ANCESTORS,
  [SubClassFeatureName.BATTLERAGER_ARMOR]:
    SubClassFeatureName.BATTLERAGER_ARMOR,
  [SubClassFeatureName.RECKLESS_ABANDON]: SubClassFeatureName.RECKLESS_ABANDON,
  [SubClassFeatureName.BATTLERAGER_CHARGE]:
    SubClassFeatureName.BATTLERAGER_CHARGE,
  [SubClassFeatureName.SPIKED_RETRIBUTION]:
    SubClassFeatureName.SPIKED_RETRIBUTION,
  [SubClassFeatureName.FORM_OF_THE_BEAST]:
    SubClassFeatureName.FORM_OF_THE_BEAST,
  [SubClassFeatureName.BESTIAL_SOUL]: SubClassFeatureName.BESTIAL_SOUL,
  [SubClassFeatureName.INFECTIOUS_FURY]: SubClassFeatureName.INFECTIOUS_FURY,
  [SubClassFeatureName.CALL_THE_HUNT]: SubClassFeatureName.CALL_THE_HUNT,
  [SubClassFeatureName.FRENZY]: SubClassFeatureName.FRENZY,
  [SubClassFeatureName.MINDLESS_RAGE]: SubClassFeatureName.MINDLESS_RAGE,
  [SubClassFeatureName.INTIMIDATING_PRESENCE]:
    SubClassFeatureName.INTIMIDATING_PRESENCE,
  [SubClassFeatureName.RETALIATION]: SubClassFeatureName.RETALIATION,
  [SubClassFeatureName.GIANTS_POWER]: SubClassFeatureName.GIANTS_POWER,
  [SubClassFeatureName.GIANTS_HAVOC]: SubClassFeatureName.GIANTS_HAVOC,
  [SubClassFeatureName.ELEMENTAL_CLEAVER]:
    SubClassFeatureName.ELEMENTAL_CLEAVER,
  [SubClassFeatureName.MIGHTY_IMPEL]: SubClassFeatureName.MIGHTY_IMPEL,
  [SubClassFeatureName.DEMIURGIC_COLLOSSUS]:
    SubClassFeatureName.DEMIURGIC_COLLOSSUS,
  [SubClassFeatureName.STORM_AURA]: SubClassFeatureName.STORM_AURA,
  [SubClassFeatureName.STORM_SOUL]: SubClassFeatureName.STORM_SOUL,
  [SubClassFeatureName.SHIELDING_STORM]: SubClassFeatureName.SHIELDING_STORM,
  [SubClassFeatureName.RAGING_STORM]: SubClassFeatureName.RAGING_STORM,
  [SubClassFeatureName.SPIRIT_SEEKER]: SubClassFeatureName.SPIRIT_SEEKER,
  [SubClassFeatureName.TOTEM_SPIRIT]: SubClassFeatureName.TOTEM_SPIRIT,
  [SubClassFeatureName.ASPECT_OF_THE_BEAST]:
    SubClassFeatureName.ASPECT_OF_THE_BEAST,
  [SubClassFeatureName.SPIRIT_WALKER]: SubClassFeatureName.SPIRIT_WALKER,
  [SubClassFeatureName.TOTEMIC_ATTUNEMENT]:
    SubClassFeatureName.TOTEMIC_ATTUNEMENT,
  [SubClassFeatureName.MAGIC_AWARENESS]: SubClassFeatureName.MAGIC_AWARENESS,
  [SubClassFeatureName.WILD_SURGE]: SubClassFeatureName.WILD_SURGE,
  [SubClassFeatureName.BOLSTERING_MAGIC]: SubClassFeatureName.BOLSTERING_MAGIC,
  [SubClassFeatureName.UNSTABLE_BACKLASH]:
    SubClassFeatureName.UNSTABLE_BACKLASH,
  [SubClassFeatureName.CONTROLLED_SURGE]: SubClassFeatureName.CONTROLLED_SURGE,
  [SubClassFeatureName.DIVINE_FURY]: SubClassFeatureName.DIVINE_FURY,
  [SubClassFeatureName.WARRIOR_OF_THE_GODS]:
    SubClassFeatureName.WARRIOR_OF_THE_GODS,
  [SubClassFeatureName.FANATICAL_FOCUS]: SubClassFeatureName.FANATICAL_FOCUS,
  [SubClassFeatureName.ZEALOUS_PRESENCE]: SubClassFeatureName.ZEALOUS_PRESENCE,
  [SubClassFeatureName.RAGE_BEYOND_DEATH]:
    SubClassFeatureName.RAGE_BEYOND_DEATH,
  [SubClassFeatureName.MOTE_OF_POTENTIAL]:
    SubClassFeatureName.MOTE_OF_POTENTIAL,
  [SubClassFeatureName.PREFORMANCE_OF_CREATION]:
    SubClassFeatureName.PREFORMANCE_OF_CREATION,
  [SubClassFeatureName.ANIMATING_PERFORMANCE]:
    SubClassFeatureName.ANIMATING_PERFORMANCE,
  [SubClassFeatureName.CREATICE_CRESCENDO]:
    SubClassFeatureName.CREATICE_CRESCENDO,
  [SubClassFeatureName.SILVER_TONGUE]: SubClassFeatureName.SILVER_TONGUE,
  [SubClassFeatureName.UNSETTLING_WORDS]: SubClassFeatureName.UNSETTLING_WORDS,
  [SubClassFeatureName.UNFAILING_INSPIRATION]:
    SubClassFeatureName.UNFAILING_INSPIRATION,
  [SubClassFeatureName.UNIVERSAL_SPEECH]: SubClassFeatureName.UNIVERSAL_SPEECH,
  [SubClassFeatureName.INFECTIOUS_INSPIRATION]:
    SubClassFeatureName.INFECTIOUS_INSPIRATION,
  [SubClassFeatureName.MANTLE_OF_INPIRATION]:
    SubClassFeatureName.MANTLE_OF_INPIRATION,
  [SubClassFeatureName.ENTHRALLING_PERFORMANCE]:
    SubClassFeatureName.ENTHRALLING_PERFORMANCE,
  [SubClassFeatureName.MANTLE_OF_MAJESTY]:
    SubClassFeatureName.MANTLE_OF_MAJESTY,
  [SubClassFeatureName.UNBREAKABLE_MAJESTY]:
    SubClassFeatureName.UNBREAKABLE_MAJESTY,
  [SubClassFeatureName.CUTTING_WORDS]: SubClassFeatureName.CUTTING_WORDS,
  [SubClassFeatureName.ADDITIONAL_MAGICAL_SECRETS]:
    SubClassFeatureName.ADDITIONAL_MAGICAL_SECRETS,
  [SubClassFeatureName.PEERLESS_SKILL]: SubClassFeatureName.PEERLESS_SKILL,
  [SubClassFeatureName.GUIDING_WHISPERS]: SubClassFeatureName.GUIDING_WHISPERS,
  [SubClassFeatureName.SPIRITUAL_FOCUS]: SubClassFeatureName.SPIRITUAL_FOCUS,
  [SubClassFeatureName.TALES_FROM_BEYOND]:
    SubClassFeatureName.TALES_FROM_BEYOND,
  [SubClassFeatureName.SPIRIT_SESSION]: SubClassFeatureName.SPIRIT_SESSION,
  [SubClassFeatureName.MYSTICAL_CONNECTION]:
    SubClassFeatureName.MYSTICAL_CONNECTION,
  [SubClassFeatureName.BLADE_FLOURISH]: SubClassFeatureName.BLADE_FLOURISH,
  [SubClassFeatureName.MASTERS_FLOURISH]: SubClassFeatureName.MASTERS_FLOURISH,
  [SubClassFeatureName.COMBAT_INSPIRATION]:
    SubClassFeatureName.COMBAT_INSPIRATION,
  [SubClassFeatureName.BATTLE_MAGIC]: SubClassFeatureName.BATTLE_MAGIC,
  [SubClassFeatureName.WORDS_OF_TERROR]: SubClassFeatureName.WORDS_OF_TERROR,
  [SubClassFeatureName.MANTLE_OF_WHISPERS]:
    SubClassFeatureName.MANTLE_OF_WHISPERS,
  [SubClassFeatureName.SHADOW_LORE]: SubClassFeatureName.SHADOW_LORE,
  [SubClassFeatureName.POTENT_SPELLCASTING]:
    SubClassFeatureName.POTENT_SPELLCASTING,
  [SubClassFeatureName.DIVINE_STRIKE]: SubClassFeatureName.DIVINE_STRIKE,
  [SubClassFeatureName.ARCANE_INITIATE]: SubClassFeatureName.ARCANE_INITIATE,
  [SubClassFeatureName.ARCANE_ABJURATION]:
    SubClassFeatureName.ARCANE_ABJURATION,
  [SubClassFeatureName.SPELL_BREAKER]: SubClassFeatureName.SPELL_BREAKER,
  [SubClassFeatureName.ARCANE_MASTERY]: SubClassFeatureName.ARCANE_MASTERY,
  [SubClassFeatureName.REAPER]: SubClassFeatureName.REAPER,
  [SubClassFeatureName.INESCAPABLE_DESTRUCTION]:
    SubClassFeatureName.INESCAPABLE_DESTRUCTION,
  [SubClassFeatureName.IMPROVED_REAPER]: SubClassFeatureName.IMPROVED_REAPER,
  [SubClassFeatureName.BLESSING_OF_THE_FORGE]:
    SubClassFeatureName.BLESSING_OF_THE_FORGE,
  [SubClassFeatureName.ARTISANS_BLESSING]:
    SubClassFeatureName.ARTISANS_BLESSING,
  [SubClassFeatureName.SOUL_OF_THE_FORGE]:
    SubClassFeatureName.SOUL_OF_THE_FORGE,
  [SubClassFeatureName.SAINT_OF_FORGE_AND_FIRE]:
    SubClassFeatureName.SAINT_OF_FORGE_AND_FIRE,
  [SubClassFeatureName.CIRCLE_OF_MORTALITY]:
    SubClassFeatureName.CIRCLE_OF_MORTALITY,
  [SubClassFeatureName.EYES_OF_THE_GRAVE]:
    SubClassFeatureName.EYES_OF_THE_GRAVE,
  [SubClassFeatureName.PATH_OF_THE_GRAVE]:
    SubClassFeatureName.PATH_OF_THE_GRAVE,
  [SubClassFeatureName.SENTINEL_AT_DEATHS_DOOR]:
    SubClassFeatureName.SENTINEL_AT_DEATHS_DOOR,
  [SubClassFeatureName.KEEPER_OF_SOULS]: SubClassFeatureName.KEEPER_OF_SOULS,
  [SubClassFeatureName.BLESSINGS_OF_KNOWLEDGE]:
    SubClassFeatureName.BLESSINGS_OF_KNOWLEDGE,
  [SubClassFeatureName.KNOWLEDGE_OF_THE_AGES]:
    SubClassFeatureName.KNOWLEDGE_OF_THE_AGES,
  [SubClassFeatureName.READ_THOUGHTS]: SubClassFeatureName.READ_THOUGHTS,
  [SubClassFeatureName.VISIONS_OF_THE_PAST]:
    SubClassFeatureName.VISIONS_OF_THE_PAST,
  [SubClassFeatureName.DISCIPLE_OF_LIFE]: SubClassFeatureName.DISCIPLE_OF_LIFE,
  [SubClassFeatureName.PRESERVE_LIFE]: SubClassFeatureName.PRESERVE_LIFE,
  [SubClassFeatureName.BLESSED_HEALER]: SubClassFeatureName.BLESSED_HEALER,
  [SubClassFeatureName.SUPREME_HEALING]: SubClassFeatureName.SUPREME_HEALING,
  [SubClassFeatureName.WARDING_FLARE]: SubClassFeatureName.WARDING_FLARE,
  [SubClassFeatureName.RADIANCE_OF_THE_DAWN]:
    SubClassFeatureName.RADIANCE_OF_THE_DAWN,
  [SubClassFeatureName.IMPROVED_FLARE]: SubClassFeatureName.IMPROVED_FLARE,
  [SubClassFeatureName.CORONA_OF_LIGHT]: SubClassFeatureName.CORONA_OF_LIGHT,
  [SubClassFeatureName.ACOLYTE_OF_NATURE]:
    SubClassFeatureName.ACOLYTE_OF_NATURE,
  [SubClassFeatureName.CHARM_ANIMALS_AND_PLANTS]:
    SubClassFeatureName.CHARM_ANIMALS_AND_PLANTS,
  [SubClassFeatureName.DAMPEN_ELEMENTS]: SubClassFeatureName.DAMPEN_ELEMENTS,
  [SubClassFeatureName.MASTER_OF_NATURE]: SubClassFeatureName.MASTER_OF_NATURE,
  [SubClassFeatureName.VOICE_OF_AUTHORITY]:
    SubClassFeatureName.VOICE_OF_AUTHORITY,
  [SubClassFeatureName.ORDERS_DEMAND]: SubClassFeatureName.ORDERS_DEMAND,
  [SubClassFeatureName.EMBODIMENT_OF_THE_LAW]:
    SubClassFeatureName.EMBODIMENT_OF_THE_LAW,
  [SubClassFeatureName.ORDERS_WRATH]: SubClassFeatureName.ORDERS_WRATH,
  [SubClassFeatureName.IMPLEMENT_OF_PEACE]:
    SubClassFeatureName.IMPLEMENT_OF_PEACE,
  [SubClassFeatureName.EMBOLDENING_BOND]: SubClassFeatureName.EMBOLDENING_BOND,
  [SubClassFeatureName.BALM_OF_PEACE]: SubClassFeatureName.BALM_OF_PEACE,
  [SubClassFeatureName.PROTECTIVE_BOND]: SubClassFeatureName.PROTECTIVE_BOND,
  [SubClassFeatureName.EXPANSIVE_BOND]: SubClassFeatureName.EXPANSIVE_BOND,
  [SubClassFeatureName.WRATH_OF_THE_STORM]:
    SubClassFeatureName.WRATH_OF_THE_STORM,
  [SubClassFeatureName.DESTRUCTIVE_WRATH]:
    SubClassFeatureName.DESTRUCTIVE_WRATH,
  [SubClassFeatureName.THUNDEROUS_STRIKE]:
    SubClassFeatureName.THUNDEROUS_STRIKE,
  [SubClassFeatureName.STORMBORN]: SubClassFeatureName.STORMBORN,
  [SubClassFeatureName.BLESSING_OF_THE_TRICKSTER]:
    SubClassFeatureName.BLESSING_OF_THE_TRICKSTER,
  [SubClassFeatureName.INVOKE_DUPLICITY]: SubClassFeatureName.INVOKE_DUPLICITY,
  [SubClassFeatureName.IMPROVED_DUPLICITY]:
    SubClassFeatureName.IMPROVED_DUPLICITY,
  [SubClassFeatureName.EYES_OF_NIGHT]: SubClassFeatureName.EYES_OF_NIGHT,
  [SubClassFeatureName.VIGILANT_BLESSING]:
    SubClassFeatureName.VIGILANT_BLESSING,
  [SubClassFeatureName.TWILIGHT_SANCTUARY]:
    SubClassFeatureName.TWILIGHT_SANCTUARY,
  [SubClassFeatureName.STEPS_OF_NIGHT]: SubClassFeatureName.STEPS_OF_NIGHT,
  [SubClassFeatureName.TWILIGHT_SHROUD]: SubClassFeatureName.TWILIGHT_SHROUD,
  [SubClassFeatureName.WAR_PRIEST]: SubClassFeatureName.WAR_PRIEST,
  [SubClassFeatureName.GUIDED_STRIKE]: SubClassFeatureName.GUIDED_STRIKE,
  [SubClassFeatureName.WAR_GODS_BLESSING]:
    SubClassFeatureName.WAR_GODS_BLESSING,
  [SubClassFeatureName.AVATAR_OF_BATTLE]: SubClassFeatureName.AVATAR_OF_BATTLE,
  [SubClassFeatureName.CIRCLE_SPELLS]: SubClassFeatureName.CIRCLE_SPELLS,
  [SubClassFeatureName.BALM_OF_THE_SUMMER_COURT]:
    SubClassFeatureName.BALM_OF_THE_SUMMER_COURT,
  [SubClassFeatureName.HEARTH_OF_MOONLIGHT_AND_SHADOWS]:
    SubClassFeatureName.HEARTH_OF_MOONLIGHT_AND_SHADOWS,
  [SubClassFeatureName.HIDDEN_PATHS]: SubClassFeatureName.HIDDEN_PATHS,
  [SubClassFeatureName.WALKER_IN_DREAMS]: SubClassFeatureName.WALKER_IN_DREAMS,
  [SubClassFeatureName.NATURAL_RECOVERY]: SubClassFeatureName.NATURAL_RECOVERY,
  [SubClassFeatureName.NATURES_WARD]: SubClassFeatureName.NATURES_WARD,
  [SubClassFeatureName.NATURES_SANCTUARY]:
    SubClassFeatureName.NATURES_SANCTUARY,
  [SubClassFeatureName.COMBAT_WILD_SHAPE]:
    SubClassFeatureName.COMBAT_WILD_SHAPE,
  [SubClassFeatureName.CIRCLE_FORMS]: SubClassFeatureName.CIRCLE_FORMS,
  [SubClassFeatureName.PRIMAL_STRIKE]: SubClassFeatureName.PRIMAL_STRIKE,
  [SubClassFeatureName.ELEMENTAL_WILD_SHAPE]:
    SubClassFeatureName.ELEMENTAL_WILD_SHAPE,
  [SubClassFeatureName.THOUSANS_FORMS]: SubClassFeatureName.THOUSANS_FORMS,
  [SubClassFeatureName.SPEECH_OF_THE_WOODS]:
    SubClassFeatureName.SPEECH_OF_THE_WOODS,
  [SubClassFeatureName.SPIRIT_TOTEM]: SubClassFeatureName.SPIRIT_TOTEM,
  [SubClassFeatureName.MIGHTY_SUMMONER]: SubClassFeatureName.MIGHTY_SUMMONER,
  [SubClassFeatureName.GUARDIAN_SPIRIT]: SubClassFeatureName.GUARDIAN_SPIRIT,
  [SubClassFeatureName.FAITHFUL_SUMMONS]: SubClassFeatureName.FAITHFUL_SUMMONS,
  [SubClassFeatureName.HALO_OF_SPORES]: SubClassFeatureName.HALO_OF_SPORES,
  [SubClassFeatureName.SYMBIOTIC_ENTITY]: SubClassFeatureName.SYMBIOTIC_ENTITY,
  [SubClassFeatureName.FUNGAL_INFESTATION]:
    SubClassFeatureName.FUNGAL_INFESTATION,
  [SubClassFeatureName.SPREADING_SPORES]: SubClassFeatureName.SPREADING_SPORES,
  [SubClassFeatureName.FUNGAL_BODY]: SubClassFeatureName.FUNGAL_BODY,
  [SubClassFeatureName.STAR_MAP]: SubClassFeatureName.STAR_MAP,
  [SubClassFeatureName.STARRY_FORM]: SubClassFeatureName.STARRY_FORM,
  [SubClassFeatureName.COSMIC_OMEN]: SubClassFeatureName.COSMIC_OMEN,
  [SubClassFeatureName.TWINKLING_CONSTELLATION]:
    SubClassFeatureName.TWINKLING_CONSTELLATION,
  [SubClassFeatureName.FULL_OF_STARS]: SubClassFeatureName.FULL_OF_STARS,
  [SubClassFeatureName.SUMMON_WILDFIRE_SPIRIT]:
    SubClassFeatureName.SUMMON_WILDFIRE_SPIRIT,
  [SubClassFeatureName.ENHANCE_BOND]: SubClassFeatureName.ENHANCE_BOND,
  [SubClassFeatureName.CAUTERIZING_FLAME]:
    SubClassFeatureName.CAUTERIZING_FLAME,
  [SubClassFeatureName.BLAZING_REVIVAL]: SubClassFeatureName.BLAZING_REVIVAL,
  [SubClassFeatureName.ARCANE_ARCHER_LORE]:
    SubClassFeatureName.ARCANE_ARCHER_LORE,
  [SubClassFeatureName.ARCANE_SHOT]: SubClassFeatureName.ARCANE_SHOT,
  [SubClassFeatureName.MAGIC_ARROW]: SubClassFeatureName.MAGIC_ARROW,
  [SubClassFeatureName.CURVING_SHOT]: SubClassFeatureName.CURVING_SHOT,
  [SubClassFeatureName.EVER_READY_SHOT]: SubClassFeatureName.EVER_READY_SHOT,
  [SubClassFeatureName.RALLYING_CRY]: SubClassFeatureName.RALLYING_CRY,
  [SubClassFeatureName.ROYAL_ENVOY]: SubClassFeatureName.ROYAL_ENVOY,
  [SubClassFeatureName.INSPIRING_SURGE]: SubClassFeatureName.INSPIRING_SURGE,
  [SubClassFeatureName.BULWARK]: SubClassFeatureName.BULWARK,
  [SubClassFeatureName.COMBAT_SUPERIORITY]:
    SubClassFeatureName.COMBAT_SUPERIORITY,
  [SubClassFeatureName.STUDENT_OF_WAR]: SubClassFeatureName.STUDENT_OF_WAR,
  [SubClassFeatureName.KNOW_YOUR_ENEMY]: SubClassFeatureName.KNOW_YOUR_ENEMY,
  [SubClassFeatureName.IMPROVED_COMBAT_SUPERIORITY]:
    SubClassFeatureName.IMPROVED_COMBAT_SUPERIORITY,
  [SubClassFeatureName.RELENTLESS]: SubClassFeatureName.RELENTLESS,
  [SubClassFeatureName.BORN_TO_THE_SADDLE]:
    SubClassFeatureName.BORN_TO_THE_SADDLE,
  [SubClassFeatureName.UNWAVERING_MARK]: SubClassFeatureName.UNWAVERING_MARK,
  [SubClassFeatureName.WARDING_MANEUVER]: SubClassFeatureName.WARDING_MANEUVER,
  [SubClassFeatureName.HOLD_THE_LINE]: SubClassFeatureName.HOLD_THE_LINE,
  [SubClassFeatureName.FEROCIOUS_CHARGER]:
    SubClassFeatureName.FEROCIOUS_CHARGER,
  [SubClassFeatureName.VIGILANT_DEFENDER]:
    SubClassFeatureName.VIGILANT_DEFENDER,
  [SubClassFeatureName.IMPROVED_CRITICAL]:
    SubClassFeatureName.IMPROVED_CRITICAL,
  [SubClassFeatureName.REMARKABLE_ATHLETE]:
    SubClassFeatureName.REMARKABLE_ATHLETE,
  [SubClassFeatureName.ADDITIONAL_FIGHTING_STYLE]:
    SubClassFeatureName.ADDITIONAL_FIGHTING_STYLE,
  [SubClassFeatureName.SUPERIOR_CRITICAL]:
    SubClassFeatureName.SUPERIOR_CRITICAL,
  [SubClassFeatureName.SURVIVOR]: SubClassFeatureName.SURVIVOR,
  [SubClassFeatureName.MANIFEST_ECHO]: SubClassFeatureName.MANIFEST_ECHO,
  [SubClassFeatureName.UNLEASH_INCARNATION]:
    SubClassFeatureName.UNLEASH_INCARNATION,
  [SubClassFeatureName.ECHO_AVATAR]: SubClassFeatureName.ECHO_AVATAR,
  [SubClassFeatureName.SHADOW_MARTYR]: SubClassFeatureName.SHADOW_MARTYR,
  [SubClassFeatureName.RECLAIM_POTENTIAL]:
    SubClassFeatureName.RECLAIM_POTENTIAL,
  [SubClassFeatureName.LEGION_OF_ONE]: SubClassFeatureName.LEGION_OF_ONE,
  [SubClassFeatureName.WEAPON_BOND]: SubClassFeatureName.WEAPON_BOND,
  [SubClassFeatureName.WAR_MAGIC]: SubClassFeatureName.WAR_MAGIC,
  [SubClassFeatureName.ELDRITCH_STRIKE]: SubClassFeatureName.ELDRITCH_STRIKE,
  [SubClassFeatureName.ARCANE_CHARGE]: SubClassFeatureName.ARCANE_CHARGE,
  [SubClassFeatureName.IMPROVED_WAR_MAGIC]:
    SubClassFeatureName.IMPROVED_WAR_MAGIC,
  [SubClassFeatureName.TELEKINETIC_ADEPT]:
    SubClassFeatureName.TELEKINETIC_ADEPT,
  [SubClassFeatureName.GUARDED_MIND]: SubClassFeatureName.GUARDED_MIND,
  [SubClassFeatureName.BULWARK_OF_FORCE]: SubClassFeatureName.BULWARK_OF_FORCE,
  [SubClassFeatureName.TELEKINETIC_MASTER]:
    SubClassFeatureName.TELEKINETIC_MASTER,
  [SubClassFeatureName.RUNE_CARVER]: SubClassFeatureName.RUNE_CARVER,
  [SubClassFeatureName.GIANTS_MIGHT]: SubClassFeatureName.GIANTS_MIGHT,
  [SubClassFeatureName.RUNIC_SHIELD]: SubClassFeatureName.RUNIC_SHIELD,
  [SubClassFeatureName.GREAT_STATURE]: SubClassFeatureName.GREAT_STATURE,
  [SubClassFeatureName.MASTER_OF_RUNES]: SubClassFeatureName.MASTER_OF_RUNES,
  [SubClassFeatureName.RUNIC_JUGGERNAUT]: SubClassFeatureName.RUNIC_JUGGERNAUT,
  [SubClassFeatureName.FIGHTING_SPIRIT]: SubClassFeatureName.FIGHTING_SPIRIT,
  [SubClassFeatureName.ELEGANT_COURTIER]: SubClassFeatureName.ELEGANT_COURTIER,
  [SubClassFeatureName.TIRELESS_SPIRIT]: SubClassFeatureName.TIRELESS_SPIRIT,
  [SubClassFeatureName.RAPID_STRIKE]: SubClassFeatureName.RAPID_STRIKE,
  [SubClassFeatureName.STRENGHT_BEFORE_DEATH]:
    SubClassFeatureName.STRENGHT_BEFORE_DEATH,
  [SubClassFeatureName.ARMS_OF_THE_ASTRAL_SELF]:
    SubClassFeatureName.ARMS_OF_THE_ASTRAL_SELF,
  [SubClassFeatureName.VISAGE_OF_THE_ASTRAL_SELF]:
    SubClassFeatureName.VISAGE_OF_THE_ASTRAL_SELF,
  [SubClassFeatureName.BODY_OF_THE_ASTRAL_SELF]:
    SubClassFeatureName.BODY_OF_THE_ASTRAL_SELF,
  [SubClassFeatureName.AWAKENED_ASTRAL_SELF]:
    SubClassFeatureName.AWAKENED_ASTRAL_SELF,
  [SubClassFeatureName.DRACONIC_DISCIPLE]:
    SubClassFeatureName.DRACONIC_DISCIPLE,
  [SubClassFeatureName.BREATH_OF_THE_DRAGON]:
    SubClassFeatureName.BREATH_OF_THE_DRAGON,
  [SubClassFeatureName.WINGS_UNFURLED]: SubClassFeatureName.WINGS_UNFURLED,
  [SubClassFeatureName.ASPECT_OF_THE_WYRM]:
    SubClassFeatureName.ASPECT_OF_THE_WYRM,
  [SubClassFeatureName.ASCENDANT_ASPECT]: SubClassFeatureName.ASCENDANT_ASPECT,
  [SubClassFeatureName.DRUNKEN_TECHNIQUE]:
    SubClassFeatureName.DRUNKEN_TECHNIQUE,
  [SubClassFeatureName.TIPSY_SWAY]: SubClassFeatureName.TIPSY_SWAY,
  [SubClassFeatureName.DRUNKARDS_LUCK]: SubClassFeatureName.DRUNKARDS_LUCK,
  [SubClassFeatureName.INTOXICATED_FRENZY]:
    SubClassFeatureName.INTOXICATED_FRENZY,
  [SubClassFeatureName.DISCIPLE_OF_THE_ELEMENTS]:
    SubClassFeatureName.DISCIPLE_OF_THE_ELEMENTS,
  [SubClassFeatureName.PATH_OF_THE_KENSEI]:
    SubClassFeatureName.PATH_OF_THE_KENSEI,
  [SubClassFeatureName.ONE_WITH_THE_BLADE]:
    SubClassFeatureName.ONE_WITH_THE_BLADE,
  [SubClassFeatureName.SHARPEN_THE_BLADE]:
    SubClassFeatureName.SHARPEN_THE_BLADE,
  [SubClassFeatureName.UNERRING_ACCURACY]:
    SubClassFeatureName.UNERRING_ACCURACY,
  [SubClassFeatureName.HOUR_OF_REAPING]: SubClassFeatureName.HOUR_OF_REAPING,
  [SubClassFeatureName.MASTERY_OF_DEATH]: SubClassFeatureName.MASTERY_OF_DEATH,
  [SubClassFeatureName.TOUCH_OF_THE_LONG_DEATH]:
    SubClassFeatureName.TOUCH_OF_THE_LONG_DEATH,
  [SubClassFeatureName.IMPLEMENT_OF_MERCY]:
    SubClassFeatureName.IMPLEMENT_OF_MERCY,
  [SubClassFeatureName.HANDS_OF_HEALING]: SubClassFeatureName.HANDS_OF_HEALING,
  [SubClassFeatureName.HANDS_OF_HARM]: SubClassFeatureName.HANDS_OF_HARM,
  [SubClassFeatureName.PHYSICIANS_TOUCH]: SubClassFeatureName.PHYSICIANS_TOUCH,
  [SubClassFeatureName.FLURRY_OF_HEALING_AND_HARM]:
    SubClassFeatureName.FLURRY_OF_HEALING_AND_HARM,
  [SubClassFeatureName.HAND_OF_ULTIMATE_MERCY]:
    SubClassFeatureName.HAND_OF_ULTIMATE_MERCY,
  [SubClassFeatureName.OPEN_HAND_TECHNIQUE]:
    SubClassFeatureName.OPEN_HAND_TECHNIQUE,
  [SubClassFeatureName.WHOLENESS_OF_BODY]:
    SubClassFeatureName.WHOLENESS_OF_BODY,
  [SubClassFeatureName.TRANQUILITY]: SubClassFeatureName.TRANQUILITY,
  [SubClassFeatureName.QUIVERING_PALM]: SubClassFeatureName.QUIVERING_PALM,
  [SubClassFeatureName.SHADOW_ARTS]: SubClassFeatureName.SHADOW_ARTS,
  [SubClassFeatureName.SHADOW_STEPS]: SubClassFeatureName.SHADOW_STEPS,
  [SubClassFeatureName.OPPORTUNIST]: SubClassFeatureName.OPPORTUNIST,
  [SubClassFeatureName.RADIANT_SUN_BOLT]: SubClassFeatureName.RADIANT_SUN_BOLT,
  [SubClassFeatureName.SEARING_ARC_STRIKE]:
    SubClassFeatureName.SEARING_ARC_STRIKE,
  [SubClassFeatureName.SEARING_SUNBURST]: SubClassFeatureName.SEARING_SUNBURST,
  [SubClassFeatureName.SUN_SHIELD]: SubClassFeatureName.SUN_SHIELD,
  [SubClassFeatureName.OATH_SPELLS]: SubClassFeatureName.OATH_SPELLS,
  [SubClassFeatureName.AURA_OF_WARDING]: SubClassFeatureName.AURA_OF_WARDING,
  [SubClassFeatureName.UNDYING_SENTINEL]: SubClassFeatureName.UNDYING_SENTINEL,
  [SubClassFeatureName.ELDER_CHAMPION]: SubClassFeatureName.ELDER_CHAMPION,
  [SubClassFeatureName.AURA_OF_CONQUEST]: SubClassFeatureName.AURA_OF_CONQUEST,
  [SubClassFeatureName.SCORNFUL_REBUKE]: SubClassFeatureName.SCORNFUL_REBUKE,
  [SubClassFeatureName.INVINCIBLE_CONQUEROR]:
    SubClassFeatureName.INVINCIBLE_CONQUEROR,
  [SubClassFeatureName.DIVINE_ALLEGIANCE]:
    SubClassFeatureName.DIVINE_ALLEGIANCE,
  [SubClassFeatureName.UNYIELDING_SAINT]: SubClassFeatureName.UNYIELDING_SAINT,
  [SubClassFeatureName.EXALTED_CHAMPION]: SubClassFeatureName.EXALTED_CHAMPION,
  [SubClassFeatureName.AURA_OF_DEVOTION]: SubClassFeatureName.AURA_OF_DEVOTION,
  [SubClassFeatureName.PURITY_OF_SPIRIT]: SubClassFeatureName.PURITY_OF_SPIRIT,
  [SubClassFeatureName.HOLY_NIMBUS]: SubClassFeatureName.HOLY_NIMBUS,
  [SubClassFeatureName.AURA_OF_ALACRITY]: SubClassFeatureName.AURA_OF_ALACRITY,
  [SubClassFeatureName.GLORIOUS_DEFENSE]: SubClassFeatureName.GLORIOUS_DEFENSE,
  [SubClassFeatureName.LIVING_LEGEND]: SubClassFeatureName.LIVING_LEGEND,
  [SubClassFeatureName.AURA_OF_THE_GUARDIAN]:
    SubClassFeatureName.AURA_OF_THE_GUARDIAN,
  [SubClassFeatureName.PROTECTIVE_SPIRIT]:
    SubClassFeatureName.PROTECTIVE_SPIRIT,
  [SubClassFeatureName.EMISSARY_OF_REDEMPTION]:
    SubClassFeatureName.EMISSARY_OF_REDEMPTION,
  [SubClassFeatureName.RELENTLESS_AVENGER]:
    SubClassFeatureName.RELENTLESS_AVENGER,
  [SubClassFeatureName.SOUL_OF_VENGEANCE]:
    SubClassFeatureName.SOUL_OF_VENGEANCE,
  [SubClassFeatureName.AVENGING_ANGEL]: SubClassFeatureName.AVENGING_ANGEL,
  [SubClassFeatureName.AURA_OF_THE_SENTINEL]:
    SubClassFeatureName.AURA_OF_THE_SENTINEL,
  [SubClassFeatureName.VIGILANT_REBUKE]: SubClassFeatureName.VIGILANT_REBUKE,
  [SubClassFeatureName.MORTAL_BULWARK]: SubClassFeatureName.MORTAL_BULWARK,
  [SubClassFeatureName.AURA_OF_HATE]: SubClassFeatureName.AURA_OF_HATE,
  [SubClassFeatureName.SUPERNATURAL_RESISTANCE]:
    SubClassFeatureName.SUPERNATURAL_RESISTANCE,
  [SubClassFeatureName.DREAD_LORD]: SubClassFeatureName.DREAD_LORD,
  [SubClassFeatureName.RANGERS_COMPANION]:
    SubClassFeatureName.RANGERS_COMPANION,
  [SubClassFeatureName.EXCEPTIONAL_TRAINING]:
    SubClassFeatureName.EXCEPTIONAL_TRAINING,
  [SubClassFeatureName.BESTIAL_FURY]: SubClassFeatureName.BESTIAL_FURY,
  [SubClassFeatureName.SHARE_SPELLS]: SubClassFeatureName.SHARE_SPELLS,
  [SubClassFeatureName.DREADFUL_STRIKES]: SubClassFeatureName.DREADFUL_STRIKES,
  [SubClassFeatureName.FEY_WANDERER_MAGIC]:
    SubClassFeatureName.FEY_WANDERER_MAGIC,
  [SubClassFeatureName.OTHERWORDLY_GLAMOUR]:
    SubClassFeatureName.OTHERWORDLY_GLAMOUR,
  [SubClassFeatureName.BEGUILING_TWIST]: SubClassFeatureName.BEGUILING_TWIST,
  [SubClassFeatureName.FEY_REINFORCEMENTS]:
    SubClassFeatureName.FEY_REINFORCEMENTS,
  [SubClassFeatureName.MISTY_WANDERER]: SubClassFeatureName.MISTY_WANDERER,
  [SubClassFeatureName.GLOOM_STALKER_MAGIC]:
    SubClassFeatureName.GLOOM_STALKER_MAGIC,
  [SubClassFeatureName.DREAD_AMBUSHER]: SubClassFeatureName.DREAD_AMBUSHER,
  [SubClassFeatureName.UMBRAL_SIGHT]: SubClassFeatureName.UMBRAL_SIGHT,
  [SubClassFeatureName.IRON_MIND]: SubClassFeatureName.IRON_MIND,
  [SubClassFeatureName.STALKERS_FLURRY]: SubClassFeatureName.STALKERS_FLURRY,
  [SubClassFeatureName.SHADOWY_DODGE]: SubClassFeatureName.SHADOWY_DODGE,
  [SubClassFeatureName.HORIZON_WALKER_MAGIC]:
    SubClassFeatureName.HORIZON_WALKER_MAGIC,
  [SubClassFeatureName.DETECT_PORTAL]: SubClassFeatureName.DETECT_PORTAL,
  [SubClassFeatureName.PLANAR_WARRIOR]: SubClassFeatureName.PLANAR_WARRIOR,
  [SubClassFeatureName.ETHEREAL_STEP]: SubClassFeatureName.ETHEREAL_STEP,
  [SubClassFeatureName.DISTANT_STRIKE]: SubClassFeatureName.DISTANT_STRIKE,
  [SubClassFeatureName.SPECTRAL_DEFENSE]: SubClassFeatureName.SPECTRAL_DEFENSE,
  [SubClassFeatureName.HUNTERS_PREY]: SubClassFeatureName.HUNTERS_PREY,
  [SubClassFeatureName.DEFENSIVE_TACTICS]:
    SubClassFeatureName.DEFENSIVE_TACTICS,
  [SubClassFeatureName.MULTIATTACK]: SubClassFeatureName.MULTIATTACK,
  [SubClassFeatureName.SUPERIOR_HUNTERS_DEFENSE]:
    SubClassFeatureName.SUPERIOR_HUNTERS_DEFENSE,
  [SubClassFeatureName.MONSTER_SLAYER_MAGIC]:
    SubClassFeatureName.MONSTER_SLAYER_MAGIC,
  [SubClassFeatureName.HUNTERS_SENSE]: SubClassFeatureName.HUNTERS_SENSE,
  [SubClassFeatureName.SLAYERS_PREY]: SubClassFeatureName.SLAYERS_PREY,
  [SubClassFeatureName.SUPERNATURAL_DEFENSE]:
    SubClassFeatureName.SUPERNATURAL_DEFENSE,
  [SubClassFeatureName.MAGIC_USERS_NEMESIS]:
    SubClassFeatureName.MAGIC_USERS_NEMESIS,
  [SubClassFeatureName.SLAYERS_COUNTER]: SubClassFeatureName.SLAYERS_COUNTER,
  [SubClassFeatureName.GATHERED_SWARM]: SubClassFeatureName.GATHERED_SWARM,
  [SubClassFeatureName.SWARMKEEPER_MAGIC]:
    SubClassFeatureName.SWARMKEEPER_MAGIC,
  [SubClassFeatureName.WRITHING_TIDE]: SubClassFeatureName.WRITHING_TIDE,
  [SubClassFeatureName.MIGHTY_SWARM]: SubClassFeatureName.MIGHTY_SWARM,
  [SubClassFeatureName.SWARMING_DISPERSAL]:
    SubClassFeatureName.SWARMING_DISPERSAL,
  [SubClassFeatureName.DRACONIC_GIFT]: SubClassFeatureName.DRACONIC_GIFT,
  [SubClassFeatureName.DRAKE_COMPANION]: SubClassFeatureName.DRAKE_COMPANION,
  [SubClassFeatureName.BOND_OF_FANG_AND_SCALE]:
    SubClassFeatureName.BOND_OF_FANG_AND_SCALE,
  [SubClassFeatureName.DRAKES_BREATH]: SubClassFeatureName.DRAKES_BREATH,
  [SubClassFeatureName.PERFECTED_BOND]: SubClassFeatureName.PERFECTED_BOND,
  [SubClassFeatureName.MAGE_HAND_LEGERDEMAIN]:
    SubClassFeatureName.MAGE_HAND_LEGERDEMAIN,
  [SubClassFeatureName.MAGICAL_AMBUSH]: SubClassFeatureName.MAGICAL_AMBUSH,
  [SubClassFeatureName.VERSATILE_TRICKSTER]:
    SubClassFeatureName.VERSATILE_TRICKSTER,
  [SubClassFeatureName.SPELL_THIEF]: SubClassFeatureName.SPELL_THIEF,
  [SubClassFeatureName.ASSASSINATE]: SubClassFeatureName.ASSASSINATE,
  [SubClassFeatureName.INFILTRATION_EXPERTISE]:
    SubClassFeatureName.INFILTRATION_EXPERTISE,
  [SubClassFeatureName.IMPOSTER]: SubClassFeatureName.IMPOSTER,
  [SubClassFeatureName.DEATH_STRIKE]: SubClassFeatureName.DEATH_STRIKE,
  [SubClassFeatureName.EAR_FOR_DECEIT]: SubClassFeatureName.EAR_FOR_DECEIT,
  [SubClassFeatureName.EYE_FOR_DETAIL]: SubClassFeatureName.EYE_FOR_DETAIL,
  [SubClassFeatureName.INSIGHTFUL_FIGHTING]:
    SubClassFeatureName.INSIGHTFUL_FIGHTING,
  [SubClassFeatureName.STEADY_EYE]: SubClassFeatureName.STEADY_EYE,
  [SubClassFeatureName.UNERRING_EYE]: SubClassFeatureName.UNERRING_EYE,
  [SubClassFeatureName.EYE_FOR_WEAKNESS]: SubClassFeatureName.EYE_FOR_WEAKNESS,
  [SubClassFeatureName.MASTER_OF_INTRIGUE]:
    SubClassFeatureName.MASTER_OF_INTRIGUE,
  [SubClassFeatureName.MASTER_OF_TACTICS]:
    SubClassFeatureName.MASTER_OF_TACTICS,
  [SubClassFeatureName.INSIGHTFUL_MANIPULATOR]:
    SubClassFeatureName.INSIGHTFUL_MANIPULATOR,
  [SubClassFeatureName.MISDIRECTION]: SubClassFeatureName.MISDIRECTION,
  [SubClassFeatureName.SOUL_OF_DECEIT]: SubClassFeatureName.SOUL_OF_DECEIT,
  [SubClassFeatureName.WHISPERS_OF_THE_DEAD]:
    SubClassFeatureName.WHISPERS_OF_THE_DEAD,
  [SubClassFeatureName.WAILS_FROM_THE_GRAVE]:
    SubClassFeatureName.WAILS_FROM_THE_GRAVE,
  [SubClassFeatureName.TOKENS_OF_THE_DEPARTED]:
    SubClassFeatureName.TOKENS_OF_THE_DEPARTED,
  [SubClassFeatureName.GHOST_WALK]: SubClassFeatureName.GHOST_WALK,
  [SubClassFeatureName.DEATHS_FRIEND]: SubClassFeatureName.DEATHS_FRIEND,
  [SubClassFeatureName.SKIRMISHER]: SubClassFeatureName.SKIRMISHER,
  [SubClassFeatureName.SURVIVALIST]: SubClassFeatureName.SURVIVALIST,
  [SubClassFeatureName.SUPERIOR_MOBILITY]:
    SubClassFeatureName.SUPERIOR_MOBILITY,
  [SubClassFeatureName.AMBUSH_MASTER]: SubClassFeatureName.AMBUSH_MASTER,
  [SubClassFeatureName.SUDDEN_STRIKE]: SubClassFeatureName.SUDDEN_STRIKE,
  [SubClassFeatureName.SOUL_BLADES]: SubClassFeatureName.SOUL_BLADES,
  [SubClassFeatureName.PSYCHIC_VEIL]: SubClassFeatureName.PSYCHIC_VEIL,
  [SubClassFeatureName.REND_MIND]: SubClassFeatureName.REND_MIND,
  [SubClassFeatureName.FANCY_FOOTWORK]: SubClassFeatureName.FANCY_FOOTWORK,
  [SubClassFeatureName.RAKISH_AUDACITY]: SubClassFeatureName.RAKISH_AUDACITY,
  [SubClassFeatureName.PANACHE]: SubClassFeatureName.PANACHE,
  [SubClassFeatureName.ELEGANT_MANEUVER]: SubClassFeatureName.ELEGANT_MANEUVER,
  [SubClassFeatureName.MASTER_DUELIST]: SubClassFeatureName.MASTER_DUELIST,
  [SubClassFeatureName.FAST_HANDS]: SubClassFeatureName.FAST_HANDS,
  [SubClassFeatureName.SECOND_STORY_WORK]:
    SubClassFeatureName.SECOND_STORY_WORK,
  [SubClassFeatureName.SUPREME_SNEAK]: SubClassFeatureName.SUPREME_SNEAK,
  [SubClassFeatureName.USE_MAGIC_DEVICE]: SubClassFeatureName.USE_MAGIC_DEVICE,
  [SubClassFeatureName.THIEVES_REFLEXES]: SubClassFeatureName.THIEVES_REFLEXES,
  [SubClassFeatureName.PSIONIC_SPELLS]: SubClassFeatureName.PSIONIC_SPELLS,
  [SubClassFeatureName.TELEPATIC_SPEECH]: SubClassFeatureName.TELEPATIC_SPEECH,
  [SubClassFeatureName.PSIONIC_SORCERY]: SubClassFeatureName.PSIONIC_SORCERY,
  [SubClassFeatureName.PSYCHIC_DEFENSES]: SubClassFeatureName.PSYCHIC_DEFENSES,
  [SubClassFeatureName.REVELATION_IN_FLESH]:
    SubClassFeatureName.REVELATION_IN_FLESH,
  [SubClassFeatureName.WARPING_IMPLOSION]:
    SubClassFeatureName.WARPING_IMPLOSION,
  [SubClassFeatureName.CLOCKWORK_MAGIC]: SubClassFeatureName.CLOCKWORK_MAGIC,
  [SubClassFeatureName.RESTORE_BALANCE]: SubClassFeatureName.RESTORE_BALANCE,
  [SubClassFeatureName.BASTION_OF_LAW]: SubClassFeatureName.BASTION_OF_LAW,
  [SubClassFeatureName.TRANCE_OF_ORDER]: SubClassFeatureName.TRANCE_OF_ORDER,
  [SubClassFeatureName.CLOCKWORK_CAVALCADE]:
    SubClassFeatureName.CLOCKWORK_CAVALCADE,
  [SubClassFeatureName.DRAGON_ANCESTOR]: SubClassFeatureName.DRAGON_ANCESTOR,
  [SubClassFeatureName.DRACONIC_RESILIENCE]:
    SubClassFeatureName.DRACONIC_RESILIENCE,
  [SubClassFeatureName.ELEMENTAL_AFFINITY]:
    SubClassFeatureName.ELEMENTAL_AFFINITY,
  [SubClassFeatureName.DRAGON_WINGS]: SubClassFeatureName.DRAGON_WINGS,
  [SubClassFeatureName.DRACONIC_PRESENCE]:
    SubClassFeatureName.DRACONIC_PRESENCE,
  [SubClassFeatureName.DIVINE_MAGIC]: SubClassFeatureName.DIVINE_MAGIC,
  [SubClassFeatureName.FAVORED_BY_THE_GODS]:
    SubClassFeatureName.FAVORED_BY_THE_GODS,
  [SubClassFeatureName.EMPOWERED_HEALING]:
    SubClassFeatureName.EMPOWERED_HEALING,
  [SubClassFeatureName.ANGELIC_FORM]: SubClassFeatureName.ANGELIC_FORM,
  [SubClassFeatureName.UNEARTHLY_RECOVERY]:
    SubClassFeatureName.UNEARTHLY_RECOVERY,
  [SubClassFeatureName.LUNAR_EMBODIMENT]: SubClassFeatureName.LUNAR_EMBODIMENT,
  [SubClassFeatureName.MOON_FIRE]: SubClassFeatureName.MOON_FIRE,
  [SubClassFeatureName.LUNAR_BOONS]: SubClassFeatureName.LUNAR_BOONS,
  [SubClassFeatureName.WAXING_AND_WANING]:
    SubClassFeatureName.WAXING_AND_WANING,
  [SubClassFeatureName.LUNAR_EMPOWERMENT]:
    SubClassFeatureName.LUNAR_EMPOWERMENT,
  [SubClassFeatureName.LUNAR_PHENOMENON]: SubClassFeatureName.LUNAR_PHENOMENON,
  [SubClassFeatureName.EYES_OF_THE_DARK]: SubClassFeatureName.EYES_OF_THE_DARK,
  [SubClassFeatureName.STRENGHT_OF_THE_GRAVE]:
    SubClassFeatureName.STRENGHT_OF_THE_GRAVE,
  [SubClassFeatureName.HOUND_OF_ILL_OMEN]:
    SubClassFeatureName.HOUND_OF_ILL_OMEN,
  [SubClassFeatureName.SHADOW_WALK]: SubClassFeatureName.SHADOW_WALK,
  [SubClassFeatureName.UMBRAL_FORM]: SubClassFeatureName.UMBRAL_FORM,
  [SubClassFeatureName.WIND_SPEAKER]: SubClassFeatureName.WIND_SPEAKER,
  [SubClassFeatureName.TEMPESTUOUS_MAGIC]:
    SubClassFeatureName.TEMPESTUOUS_MAGIC,
  [SubClassFeatureName.HEARTH_OF_THE_STORM]:
    SubClassFeatureName.HEARTH_OF_THE_STORM,
  [SubClassFeatureName.STORM_GUIDE]: SubClassFeatureName.STORM_GUIDE,
  [SubClassFeatureName.STRORMS_FURY]: SubClassFeatureName.STRORMS_FURY,
  [SubClassFeatureName.WIND_SOUL]: SubClassFeatureName.WIND_SOUL,
  [SubClassFeatureName.WILD_MAGIC_SURGE]: SubClassFeatureName.WILD_MAGIC_SURGE,
  [SubClassFeatureName.TIDES_OF_CHAOS]: SubClassFeatureName.TIDES_OF_CHAOS,
  [SubClassFeatureName.BEND_LUCK]: SubClassFeatureName.BEND_LUCK,
  [SubClassFeatureName.CONTROLLED_CHAOS]: SubClassFeatureName.CONTROLLED_CHAOS,
  [SubClassFeatureName.SPELL_BOMBARDMENT]:
    SubClassFeatureName.SPELL_BOMBARDMENT,
  [SubClassFeatureName.EXPANDED_SPELL_LIST]:
    SubClassFeatureName.EXPANDED_SPELL_LIST,
  [SubClassFeatureName.FEY_PRESENCE]: SubClassFeatureName.FEY_PRESENCE,
  [SubClassFeatureName.MISTY_ESCAPE]: SubClassFeatureName.MISTY_ESCAPE,
  [SubClassFeatureName.BEGUILING_DEFENSES]:
    SubClassFeatureName.BEGUILING_DEFENSES,
  [SubClassFeatureName.DARK_DELIRIUM]: SubClassFeatureName.DARK_DELIRIUM,
  [SubClassFeatureName.HEALING_LIGHT]: SubClassFeatureName.HEALING_LIGHT,
  [SubClassFeatureName.RADIANT_SOUL]: SubClassFeatureName.RADIANT_SOUL,
  [SubClassFeatureName.CELESTIAL_RESISTANCE]:
    SubClassFeatureName.CELESTIAL_RESISTANCE,
  [SubClassFeatureName.SEARING_VENGEANCE]:
    SubClassFeatureName.SEARING_VENGEANCE,
  [SubClassFeatureName.TENTACLE_OF_THE_DEEP]:
    SubClassFeatureName.TENTACLE_OF_THE_DEEP,
  [SubClassFeatureName.GIFT_OF_THE_SEA]: SubClassFeatureName.GIFT_OF_THE_SEA,
  [SubClassFeatureName.OCEANIC_SOUL]: SubClassFeatureName.OCEANIC_SOUL,
  [SubClassFeatureName.GUARDIAN_COIL]: SubClassFeatureName.GUARDIAN_COIL,
  [SubClassFeatureName.GRASPING_TENTACLES]:
    SubClassFeatureName.GRASPING_TENTACLES,
  [SubClassFeatureName.FATHOMLESS_PLUNGE]:
    SubClassFeatureName.FATHOMLESS_PLUNGE,
  [SubClassFeatureName.DARK_ONES_BLESSING]:
    SubClassFeatureName.DARK_ONES_BLESSING,
  [SubClassFeatureName.DARK_ONES_OWN_LUCK]:
    SubClassFeatureName.DARK_ONES_OWN_LUCK,
  [SubClassFeatureName.FIENDISH_RESILIENCE]:
    SubClassFeatureName.FIENDISH_RESILIENCE,
  [SubClassFeatureName.HURL_THROUGH_HELL]:
    SubClassFeatureName.HURL_THROUGH_HELL,
  [SubClassFeatureName.GENIES_VESSEL]: SubClassFeatureName.GENIES_VESSEL,
  [SubClassFeatureName.ELEMENTAL_GIFT]: SubClassFeatureName.ELEMENTAL_GIFT,
  [SubClassFeatureName.SANCTUARY_VESSEL]: SubClassFeatureName.SANCTUARY_VESSEL,
  [SubClassFeatureName.LIMITED_WISH]: SubClassFeatureName.LIMITED_WISH,
  [SubClassFeatureName.AWAKENED_MIND]: SubClassFeatureName.AWAKENED_MIND,
  [SubClassFeatureName.ENTROPIC_WARD]: SubClassFeatureName.ENTROPIC_WARD,
  [SubClassFeatureName.THOUGHT_SHIELD]: SubClassFeatureName.THOUGHT_SHIELD,
  [SubClassFeatureName.CREATE_THRALL]: SubClassFeatureName.CREATE_THRALL,
  [SubClassFeatureName.HEXBLADES_CURSE]: SubClassFeatureName.HEXBLADES_CURSE,
  [SubClassFeatureName.HEX_WARRIOR]: SubClassFeatureName.HEX_WARRIOR,
  [SubClassFeatureName.ACCURSED_SPECTER]: SubClassFeatureName.ACCURSED_SPECTER,
  [SubClassFeatureName.ARMOR_OF_HEXES]: SubClassFeatureName.ARMOR_OF_HEXES,
  [SubClassFeatureName.MASTER_OF_HEXES]: SubClassFeatureName.MASTER_OF_HEXES,
  [SubClassFeatureName.FORM_OF_DREAD]: SubClassFeatureName.FORM_OF_DREAD,
  [SubClassFeatureName.GRAVE_TOUCHED]: SubClassFeatureName.GRAVE_TOUCHED,
  [SubClassFeatureName.NECROTIC_HUSK]: SubClassFeatureName.NECROTIC_HUSK,
  [SubClassFeatureName.SPIRIT_PROJECTION]:
    SubClassFeatureName.SPIRIT_PROJECTION,
  [SubClassFeatureName.AMONG_THE_DEAD]: SubClassFeatureName.AMONG_THE_DEAD,
  [SubClassFeatureName.DEFY_DEATH]: SubClassFeatureName.DEFY_DEATH,
  [SubClassFeatureName.UNDYING_NATURE]: SubClassFeatureName.UNDYING_NATURE,
  [SubClassFeatureName.INDESTRUCTIBLE_LIFE]:
    SubClassFeatureName.INDESTRUCTIBLE_LIFE,
  [SubClassFeatureName.ABJURATION_SAVANT]:
    SubClassFeatureName.ABJURATION_SAVANT,
  [SubClassFeatureName.ARCANE_WARD]: SubClassFeatureName.ARCANE_WARD,
  [SubClassFeatureName.PROJECTED_WARD]: SubClassFeatureName.PROJECTED_WARD,
  [SubClassFeatureName.IMPROVED_ABJURATION]:
    SubClassFeatureName.IMPROVED_ABJURATION,
  [SubClassFeatureName.SPELL_RESISTANCE]: SubClassFeatureName.SPELL_RESISTANCE,
  [SubClassFeatureName.TRAINING_IN_WAR_AND_SONG]:
    SubClassFeatureName.TRAINING_IN_WAR_AND_SONG,
  [SubClassFeatureName.BLADESONG]: SubClassFeatureName.BLADESONG,
  [SubClassFeatureName.SONG_OF_DEFENSE]: SubClassFeatureName.SONG_OF_DEFENSE,
  [SubClassFeatureName.SONG_OF_VICTORY]: SubClassFeatureName.SONG_OF_VICTORY,
  [SubClassFeatureName.CHRONAL_SHIFT]: SubClassFeatureName.CHRONAL_SHIFT,
  [SubClassFeatureName.TEMPORAL_AWARENESS]:
    SubClassFeatureName.TEMPORAL_AWARENESS,
  [SubClassFeatureName.MOMENTARY_STASIS]: SubClassFeatureName.MOMENTARY_STASIS,
  [SubClassFeatureName.ARCANE_ABEYANCE]: SubClassFeatureName.ARCANE_ABEYANCE,
  [SubClassFeatureName.CONVERGENT_FUTURE]:
    SubClassFeatureName.CONVERGENT_FUTURE,
  [SubClassFeatureName.CONJURATION_SAVANT]:
    SubClassFeatureName.CONJURATION_SAVANT,
  [SubClassFeatureName.MINOR_CONJURATION]:
    SubClassFeatureName.MINOR_CONJURATION,
  [SubClassFeatureName.BENING_TRANSPORTATION]:
    SubClassFeatureName.BENING_TRANSPORTATION,
  [SubClassFeatureName.FOCUSED_CONJURATION]:
    SubClassFeatureName.FOCUSED_CONJURATION,
  [SubClassFeatureName.DURABLE_SUMMONS]: SubClassFeatureName.DURABLE_SUMMONS,
  [SubClassFeatureName.DIVINATION_SAVANT]:
    SubClassFeatureName.DIVINATION_SAVANT,
  [SubClassFeatureName.PORTENT]: SubClassFeatureName.PORTENT,
  [SubClassFeatureName.EXPERT_DIVINATION]:
    SubClassFeatureName.EXPERT_DIVINATION,
  [SubClassFeatureName.THE_THIRD_EYE]: SubClassFeatureName.THE_THIRD_EYE,
  [SubClassFeatureName.GREATER_PORTENT]: SubClassFeatureName.GREATER_PORTENT,
  [SubClassFeatureName.ENCHANTMENT_SAVANT]:
    SubClassFeatureName.ENCHANTMENT_SAVANT,
  [SubClassFeatureName.HYPNOTIC_GAZE]: SubClassFeatureName.HYPNOTIC_GAZE,
  [SubClassFeatureName.INSTINCTIVE_CHARM]:
    SubClassFeatureName.INSTINCTIVE_CHARM,
  [SubClassFeatureName.SPLIT_ENCHANTMENT]:
    SubClassFeatureName.SPLIT_ENCHANTMENT,
  [SubClassFeatureName.ALTER_MEMORIES]: SubClassFeatureName.ALTER_MEMORIES,
  [SubClassFeatureName.EVOCATION_SAVANT]: SubClassFeatureName.EVOCATION_SAVANT,
  [SubClassFeatureName.SCULPT_SPELLS]: SubClassFeatureName.SCULPT_SPELLS,
  [SubClassFeatureName.POTENT_CANTRIP]: SubClassFeatureName.POTENT_CANTRIP,
  [SubClassFeatureName.EMPOWERED_EVOCATION]:
    SubClassFeatureName.EMPOWERED_EVOCATION,
  [SubClassFeatureName.OVERCHANNEL]: SubClassFeatureName.OVERCHANNEL,
  [SubClassFeatureName.ADJUST_DENSITY]: SubClassFeatureName.ADJUST_DENSITY,
  [SubClassFeatureName.GRAVITY_WELL]: SubClassFeatureName.GRAVITY_WELL,
  [SubClassFeatureName.VIOLENT_ATTRACTION]:
    SubClassFeatureName.VIOLENT_ATTRACTION,
  [SubClassFeatureName.EVENT_HORIZON]: SubClassFeatureName.EVENT_HORIZON,
  [SubClassFeatureName.ILLUSION_SAVANT]: SubClassFeatureName.ILLUSION_SAVANT,
  [SubClassFeatureName.IMPROVED_MINOR_ILLUSION]:
    SubClassFeatureName.IMPROVED_MINOR_ILLUSION,
  [SubClassFeatureName.MALLEABLE_ILLUSIONS]:
    SubClassFeatureName.MALLEABLE_ILLUSIONS,
  [SubClassFeatureName.ILLUSORY_SELF]: SubClassFeatureName.ILLUSORY_SELF,
  [SubClassFeatureName.ILLUSORY_REALITY]: SubClassFeatureName.ILLUSORY_REALITY,
  [SubClassFeatureName.NECROMANCY_SAVANT]:
    SubClassFeatureName.NECROMANCY_SAVANT,
  [SubClassFeatureName.GRIM_HARVEST]: SubClassFeatureName.GRIM_HARVEST,
  [SubClassFeatureName.UNDEAD_THRALLS]: SubClassFeatureName.UNDEAD_THRALLS,
  [SubClassFeatureName.INURED_TO_UNDEAD]: SubClassFeatureName.INURED_TO_UNDEAD,
  [SubClassFeatureName.COMMAND_UNDEAD]: SubClassFeatureName.COMMAND_UNDEAD,
  [SubClassFeatureName.WIZARDLY_QUILL]: SubClassFeatureName.WIZARDLY_QUILL,
  [SubClassFeatureName.AWAKENED_SPELLBOOK]:
    SubClassFeatureName.AWAKENED_SPELLBOOK,
  [SubClassFeatureName.MANIFEST_MIND]: SubClassFeatureName.MANIFEST_MIND,
  [SubClassFeatureName.MASTER_SCIVINER]: SubClassFeatureName.MASTER_SCIVINER,
  [SubClassFeatureName.ONE_WITH_THE_WORLD]:
    SubClassFeatureName.ONE_WITH_THE_WORLD,
  [SubClassFeatureName.TRANSMUTATION_SAVANT]:
    SubClassFeatureName.TRANSMUTATION_SAVANT,
  [SubClassFeatureName.MINOR_ALCHEMY]: SubClassFeatureName.MINOR_ALCHEMY,
  [SubClassFeatureName.TRANSMUTERS_STONE]:
    SubClassFeatureName.TRANSMUTERS_STONE,
  [SubClassFeatureName.SHAPECHANGER]: SubClassFeatureName.SHAPECHANGER,
  [SubClassFeatureName.MASTER_TRANSMUTER]:
    SubClassFeatureName.MASTER_TRANSMUTER,
  [SubClassFeatureName.ARCANE_DEFLECTION]:
    SubClassFeatureName.ARCANE_DEFLECTION,
  [SubClassFeatureName.TACTICAL_WIT]: SubClassFeatureName.TACTICAL_WIT,
  [SubClassFeatureName.POWER_SURGE]: SubClassFeatureName.POWER_SURGE,
  [SubClassFeatureName.DURABLE_MAGIC]: SubClassFeatureName.DURABLE_MAGIC,
  [SubClassFeatureName.DEFLECTING_SHROUD]:
    SubClassFeatureName.DEFLECTING_SHROUD,
};
