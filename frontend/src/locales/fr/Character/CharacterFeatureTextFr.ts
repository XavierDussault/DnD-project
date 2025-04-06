import CharacterFeatureText from "@/locales/interfaces/Character/CharacterFeatureText";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";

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

  // Subclass Features
  [SubClassFeatureName.BONUS_PROFICIENCIES]: "Maîtrises supplémentaires",
  [SubClassFeatureName.BONUS_CANTRIP]: "Tour de magie supplémentaire",
  [SubClassFeatureName.TOUCH_OF_DEATH]: SubClassFeatureName.TOUCH_OF_DEATH,
  [SubClassFeatureName.CLOAK_OF_SHADOWS]: "Linceul d'ombre",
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
  [SubClassFeatureName.SPITIR_SHIELD]: SubClassFeatureName.SPITIR_SHIELD,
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
  [SubClassFeatureName.FRENZY]: "Frénésie",
  [SubClassFeatureName.MINDLESS_RAGE]: "Rage aveugle",
  [SubClassFeatureName.INTIMIDATING_PRESENCE]: "Présence intimidante",
  [SubClassFeatureName.RETALIATION]: "Représailles",
  [SubClassFeatureName.GIANT_POWER]: SubClassFeatureName.GIANT_POWER,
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
  [SubClassFeatureName.SPIRIT_SEEKER]: "Quêteur spitituel",
  [SubClassFeatureName.TOTEM_SPIRIT]: "Totem Spirituel",
  [SubClassFeatureName.ASPECT_OF_THE_BEAST]: "Aspect de la bête",
  [SubClassFeatureName.SPIRIT_WALKER]: "Marcheur spirituel",
  [SubClassFeatureName.TOTEMIC_ATTUNEMENT]: "Harmonisation totémique",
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
  [SubClassFeatureName.CUTTING_WORDS]: "Mots cniglants",
  [SubClassFeatureName.ADDITIONAL_MAGICAL_SECRETS]:
    "Secrets magiques supplémentaires",
  [SubClassFeatureName.PEERLESS_SKILL]: "Habiletés hors-pair",
  [SubClassFeatureName.GUIDING_WHISPERS]: SubClassFeatureName.GUIDING_WHISPERS,
  [SubClassFeatureName.SPIRITUAL_FOCUS]: SubClassFeatureName.SPIRITUAL_FOCUS,
  [SubClassFeatureName.TALES_FROM_BEYOND]:
    SubClassFeatureName.TALES_FROM_BEYOND,
  [SubClassFeatureName.SPIRIT_SESSION]: SubClassFeatureName.SPIRIT_SESSION,
  [SubClassFeatureName.MYSTICAL_CONNECTION]:
    SubClassFeatureName.MYSTICAL_CONNECTION,
  [SubClassFeatureName.BLADE_FLOURISH]: SubClassFeatureName.BLADE_FLOURISH,
  [SubClassFeatureName.MASTERS_FLOURISH]: SubClassFeatureName.MASTERS_FLOURISH,
  [SubClassFeatureName.COMBAT_INSPIRATION]: "Inspiration martiale",
  [SubClassFeatureName.BATTLE_MAGIC]: "Magie guerrière",
  [SubClassFeatureName.WORDS_OF_TERROR]: SubClassFeatureName.WORDS_OF_TERROR,
  [SubClassFeatureName.MANTLE_OF_WHISPERS]:
    SubClassFeatureName.MANTLE_OF_WHISPERS,
  [SubClassFeatureName.SHADOW_LORE]: SubClassFeatureName.SHADOW_LORE,
  [SubClassFeatureName.POTENT_SPELLCASTING]: "Incantation puissante",
  [SubClassFeatureName.DIVINE_STRIKE]: "Frappe divine",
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
  [SubClassFeatureName.BLESSINGS_OF_KNOWLEDGE]: "Bénédiction du savoir",
  [SubClassFeatureName.KNOWLEDGE_OF_THE_AGES]: "Connaissances du passé",
  [SubClassFeatureName.READ_THOUGHTS]: "Lecture des pensées",
  [SubClassFeatureName.VISIONS_OF_THE_PAST]: "Vision du passé",
  [SubClassFeatureName.DISCIPLE_OF_LIFE]: "Disciple de la vie",
  [SubClassFeatureName.PRESERVE_LIFE]: "Préserver la vie",
  [SubClassFeatureName.BLESSED_HEALER]: "Guérisseur béni",
  [SubClassFeatureName.SUPREME_HEALING]: "Guérison suprême",
  [SubClassFeatureName.WARDING_FLARE]: "Illumination protectrice",
  [SubClassFeatureName.RADIANCE_OF_THE_DAWN]: "Aube radieuse",
  [SubClassFeatureName.IMPROVED_FLARE]: "Illumination améliorée",
  [SubClassFeatureName.CORONA_OF_LIGHT]: "Halo de lumière",
  [SubClassFeatureName.ACOLYTE_OF_NATURE]: "Acolyte de la nature",
  [SubClassFeatureName.CHARM_ANIMALS_AND_PLANTS]:
    "Charmer les animaux et les plantes",
  [SubClassFeatureName.DAMPEN_ELEMENTS]: "Atténuer les éléments",
  [SubClassFeatureName.MASTER_OF_NATURE]: "Maître de la nature",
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
  [SubClassFeatureName.WRATH_OF_THE_STORM]: "Fureur de l'ouragan",
  [SubClassFeatureName.DESTRUCTIVE_WRATH]: "Fureur destructrice",
  [SubClassFeatureName.THUNDEROUS_STRIKE]: "Frappe tonnante",
  [SubClassFeatureName.STORMBORN]: "Né des tempêtes",
  [SubClassFeatureName.BLESSING_OF_THE_TRICKSTER]: "Bénédiction de l'escroc",
  [SubClassFeatureName.INVOKE_DUPLICITY]: "Invocation de diplicata",
  [SubClassFeatureName.IMPROVED_DUPLICITY]: "Duplicata amélioré",
  [SubClassFeatureName.EYES_OF_NIGHT]: SubClassFeatureName.EYES_OF_NIGHT,
  [SubClassFeatureName.VIGILANT_BLESSING]:
    SubClassFeatureName.VIGILANT_BLESSING,
  [SubClassFeatureName.TWILIGHT_SANCTUARY]:
    SubClassFeatureName.TWILIGHT_SANCTUARY,
  [SubClassFeatureName.STEPS_OF_NIGHT]: SubClassFeatureName.STEPS_OF_NIGHT,
  [SubClassFeatureName.TWILIGHT_SHROUD]: SubClassFeatureName.TWILIGHT_SHROUD,
  [SubClassFeatureName.WAR_PRIEST]: "Prêtre de guerre",
  [SubClassFeatureName.GUIDED_STRIKE]: "Frappe guidée",
  [SubClassFeatureName.WAR_GODS_BLESSING]: "Bénédiction du dieu de la guerre",
  [SubClassFeatureName.AVATAR_OF_BATTLE]: "Avatar de la bataille",
  [SubClassFeatureName.CIRCLE_SPELLS]: "Sorts de cercle",
  [SubClassFeatureName.BALM_OF_THE_SUMMER_COURT]:
    SubClassFeatureName.BALM_OF_THE_SUMMER_COURT,
  [SubClassFeatureName.HEARTH_OF_MOONLIGHT_AND_SHADOWS]:
    SubClassFeatureName.HEARTH_OF_MOONLIGHT_AND_SHADOWS,
  [SubClassFeatureName.HIDDEN_PATHS]: SubClassFeatureName.HIDDEN_PATHS,
  [SubClassFeatureName.WALKER_IN_DREAMS]: SubClassFeatureName.WALKER_IN_DREAMS,
  [SubClassFeatureName.NATURAL_RECOVERY]: "Récupération naturelle",
  [SubClassFeatureName.NATURES_WARD]: "Protection de la nature",
  [SubClassFeatureName.NATURES_SANCTUARY]: "Sanctuaire de la nature",
  [SubClassFeatureName.COMBAT_WILD_SHAPE]: "Forme sauvage de combat",
  [SubClassFeatureName.CIRCLE_FORMS]: "Forme du cercle",
  [SubClassFeatureName.PRIMAL_STRIKE]: "Frape primitive",
  [SubClassFeatureName.ELEMENTAL_WILD_SHAPE]: "Forme sauvage élémentaire",
  [SubClassFeatureName.THOUSANS_FORMS]: "Mille visages",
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
  [SubClassFeatureName.COMBAT_SUPERIORITY]: "Supériorité de combat",
  [SubClassFeatureName.STUDENT_OF_WAR]: "Apprenti en temps de guerre",
  [SubClassFeatureName.KNOW_YOUR_ENEMY]: "Connaître son ennemi",
  [SubClassFeatureName.IMPROVED_COMBAT_SUPERIORITY]:
    "Supériorité de combat améliorée",
  [SubClassFeatureName.RELENTLESS]: "Implacable",
  [SubClassFeatureName.BORN_TO_THE_SADDLE]:
    SubClassFeatureName.BORN_TO_THE_SADDLE,
  [SubClassFeatureName.UNWAVERING_MARK]: SubClassFeatureName.UNWAVERING_MARK,
  [SubClassFeatureName.WARDING_MANEUVER]: SubClassFeatureName.WARDING_MANEUVER,
  [SubClassFeatureName.HOLD_THE_LINE]: SubClassFeatureName.HOLD_THE_LINE,
  [SubClassFeatureName.FEROCIOUS_CHARGER]:
    SubClassFeatureName.FEROCIOUS_CHARGER,
  [SubClassFeatureName.VGILANT_DEFENDER]: SubClassFeatureName.VGILANT_DEFENDER,
  [SubClassFeatureName.IMPROVED_CRITICAL]: "Critique amélioré",
  [SubClassFeatureName.REMARKABLE_ATHLETE]: "Athlète remarquable",
  [SubClassFeatureName.ADDITIONAL_FIGHTING_STYLE]:
    "Style de combat supplémentaire",
  [SubClassFeatureName.SUPERIOR_CRITICAL]: "Critique supérieur",
  [SubClassFeatureName.SURVIVOR]: "Survivant",
  [SubClassFeatureName.MANIFEST_ECHO]: SubClassFeatureName.MANIFEST_ECHO,
  [SubClassFeatureName.UNLEASH_INCARNATION]:
    SubClassFeatureName.UNLEASH_INCARNATION,
  [SubClassFeatureName.ECHO_AVATAR]: SubClassFeatureName.ECHO_AVATAR,
  [SubClassFeatureName.SHADOW_MARTYR]: SubClassFeatureName.SHADOW_MARTYR,
  [SubClassFeatureName.RECLAIM_POTENTIAL]:
    SubClassFeatureName.RECLAIM_POTENTIAL,
  [SubClassFeatureName.LEGION_OF_ONE]: SubClassFeatureName.LEGION_OF_ONE,
  [SubClassFeatureName.WEAPON_BOND]: "Lien avec une arme",
  [SubClassFeatureName.WAR_MAGIC]: "Magie de guerre",
  [SubClassFeatureName.ELDRITCH_STRIKE]: "Frappe occulte",
  [SubClassFeatureName.ARCANE_CHARGE]: "Charge arcanique",
  [SubClassFeatureName.IMPROVED_WAR_MAGIC]: "Magie de guerre améliorée",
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
  [SubClassFeatureName.DISCIPLE_OF_THE_ELEMENTS]: "Disciple des éléments",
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
  [SubClassFeatureName.OPEN_HAND_TECHNIQUE]: "Technique de la main ouverte",
  [SubClassFeatureName.WHOLENESS_OF_BODY]: "Intégrité physique",
  [SubClassFeatureName.TRANQUILITY]: "Tranquilité",
  [SubClassFeatureName.QUIVERING_PALM]: "Paume frémissante",
  [SubClassFeatureName.SHADOW_ARTS]: "Arts de l'ombre",
  [SubClassFeatureName.SHADOW_STEPS]: "Pas de l'ombre",
  [SubClassFeatureName.OPPORTUNIST]: "Opportuniste",
  [SubClassFeatureName.RADIANT_SUN_BOLT]: SubClassFeatureName.RADIANT_SUN_BOLT,
  [SubClassFeatureName.SEARING_ARC_STRIKE]:
    SubClassFeatureName.SEARING_ARC_STRIKE,
  [SubClassFeatureName.SEARING_SUNBURST]: SubClassFeatureName.SEARING_SUNBURST,
  [SubClassFeatureName.SUN_SHIELD]: SubClassFeatureName.SUN_SHIELD,
  [SubClassFeatureName.OATH_SPELLS]: "Sorts de serment",
  [SubClassFeatureName.AURA_OF_WARDING]: "Aura de résistance",
  [SubClassFeatureName.UNDYING_SENTINEL]: "Sentinelle immortelle",
  [SubClassFeatureName.ELDER_CHAMPION]: "Champion antique",
  [SubClassFeatureName.AURA_OF_CONQUEST]: SubClassFeatureName.AURA_OF_CONQUEST,
  [SubClassFeatureName.SCORNFUL_REBUKE]: SubClassFeatureName.SCORNFUL_REBUKE,
  [SubClassFeatureName.INVINCIBLE_CONQUEROR]:
    SubClassFeatureName.INVINCIBLE_CONQUEROR,
  [SubClassFeatureName.DIVINE_ALLEGIANCE]:
    SubClassFeatureName.DIVINE_ALLEGIANCE,
  [SubClassFeatureName.UNYIELDING_SAINT]: SubClassFeatureName.UNYIELDING_SAINT,
  [SubClassFeatureName.EXALTED_CHAMPION]: SubClassFeatureName.EXALTED_CHAMPION,
  [SubClassFeatureName.AURA_OF_DEVOTION]: "Aura de dévotion",
  [SubClassFeatureName.PURITY_OF_SPIRIT]: "Pureté de l'esprit",
  [SubClassFeatureName.HOLY_NIMBUS]: "Halo sacré",
  [SubClassFeatureName.AURA_OF_ALACRITY]: SubClassFeatureName.AURA_OF_ALACRITY,
  [SubClassFeatureName.GLORIOUS_DEFENSE]: SubClassFeatureName.GLORIOUS_DEFENSE,
  [SubClassFeatureName.LIVING_LEGEND]: SubClassFeatureName.LIVING_LEGEND,
  [SubClassFeatureName.AURA_OF_THE_GUARDIAN]:
    SubClassFeatureName.AURA_OF_THE_GUARDIAN,
  [SubClassFeatureName.PROTECTIVE_SPIRIT]:
    SubClassFeatureName.PROTECTIVE_SPIRIT,
  [SubClassFeatureName.EMISSARY_OF_REDEMPTION]:
    SubClassFeatureName.EMISSARY_OF_REDEMPTION,
  [SubClassFeatureName.RELENTLESS_AVENGER]: "Infatiguable vengeur",
  [SubClassFeatureName.SOUL_OF_VENGEANCE]: "Âme vengeresse",
  [SubClassFeatureName.AVENGING_ANGEL]: "Ange de la vengeance",
  [SubClassFeatureName.AURA_OF_THE_SENTINEL]:
    SubClassFeatureName.AURA_OF_THE_SENTINEL,
  [SubClassFeatureName.VIGILANT_REBUKE]: SubClassFeatureName.VIGILANT_REBUKE,
  [SubClassFeatureName.MORTAL_BULWARK]: SubClassFeatureName.MORTAL_BULWARK,
  [SubClassFeatureName.AURA_OF_HATE]: SubClassFeatureName.AURA_OF_HATE,
  [SubClassFeatureName.SUPERNATURAL_RESISTANCE]:
    SubClassFeatureName.SUPERNATURAL_RESISTANCE,
  [SubClassFeatureName.DREAD_LORD]: SubClassFeatureName.DREAD_LORD,
  [SubClassFeatureName.RANGERS_COMPANION]: "Companion du rôdeur",
  [SubClassFeatureName.EXCEPTIONAL_TRAINING]: "Entraînement exceptionnel",
  [SubClassFeatureName.BESTIAL_FURY]: "Fureur bestiale",
  [SubClassFeatureName.SHARE_SPELLS]: "Partage de sorts",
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
  [SubClassFeatureName.HUNTERS_PREY]: "La proie du chasseur",
  [SubClassFeatureName.DEFENSIVE_TACTICS]: "Tactiques défensives",
  [SubClassFeatureName.MULTIATTACK]: "Attaques multiples",
  [SubClassFeatureName.SUPERIOR_HUNTERS_DEFENSE]:
    "Défense de chasseur supérieure",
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
  [SubClassFeatureName.MAGE_HAND_LEGERDEMAIN]: "Escamotage Main de mage",
  [SubClassFeatureName.MAGICAL_AMBUSH]: "Ambuscade magique",
  [SubClassFeatureName.VERSATILE_TRICKSTER]: "Arnaqueur polyvalent",
  [SubClassFeatureName.SPELL_THIEF]: "Voleur de sort",
  [SubClassFeatureName.ASSASSINATE]: "Assassinat",
  [SubClassFeatureName.INFILTRATION_EXPERTISE]: "Expert en infiltration",
  [SubClassFeatureName.IMPOSTER]: "Imposteur",
  [SubClassFeatureName.DEATH_STRIKE]: "Frappe mortelle",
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
  [SubClassFeatureName.FAST_HANDS]: "Mains lestes",
  [SubClassFeatureName.SECOND_STORY_WORK]: "Monte-en-l'air",
  [SubClassFeatureName.SUPREME_SNEAK]: "Furtivité suprême",
  [SubClassFeatureName.USE_MAGIC_DEVICE]: "Utilisation d'objets magiques",
  [SubClassFeatureName.THIEVES_REFLEXES]: "Réflexes de voleur",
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
  [SubClassFeatureName.DRAGON_ANCESTOR]: "Ancêtre dragon",
  [SubClassFeatureName.DRACONIC_RESILIENCE]: "Résistance draconique",
  [SubClassFeatureName.ELEMENTAL_AFFINITY]: "Affinité élémentaire",
  [SubClassFeatureName.DRAGON_WINGS]: "Ailes de dragon",
  [SubClassFeatureName.DRACONIC_PRESENCE]: "Présence draconique",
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
  [SubClassFeatureName.WILD_MAGIC_SURGE]: "Pic de magie sauvage",
  [SubClassFeatureName.TIDES_OF_CHAOS]: "Marée du chaos",
  [SubClassFeatureName.BEND_LUCK]: "Forcer la chance",
  [SubClassFeatureName.CONTROLLED_CHAOS]: "Chaos controlé",
  [SubClassFeatureName.SPELL_BOMBARDMENT]: "Bombardement magique",
  [SubClassFeatureName.EXPANDED_SPELL_LIST]: "Liste de sorts étendue",
  [SubClassFeatureName.FEY_PRESENCE]: "Présence féerique",
  [SubClassFeatureName.MISTY_ESCAPE]: "Échapatoire brumeuse",
  [SubClassFeatureName.BEGUILING_DEFENSES]: "Charmante défense",
  [SubClassFeatureName.DARK_DELIRIUM]: "Sombre délire",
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
  [SubClassFeatureName.DARK_ONES_BLESSING]: "Bénédiction du ténébreux",
  [SubClassFeatureName.DARK_ONES_OWN_LUCK]: "Chance du ténébreux",
  [SubClassFeatureName.FIENDISH_RESILIENCE]: "Résistance fiélonne",
  [SubClassFeatureName.HURL_THROUGH_HELL]: "Traversée des enfers",
  [SubClassFeatureName.GENIES_VESSEL]: SubClassFeatureName.GENIES_VESSEL,
  [SubClassFeatureName.ELEMENTAL_GIFT]: SubClassFeatureName.ELEMENTAL_GIFT,
  [SubClassFeatureName.SANCTUARY_VESSEL]: SubClassFeatureName.SANCTUARY_VESSEL,
  [SubClassFeatureName.LIMITED_WISH]: SubClassFeatureName.LIMITED_WISH,
  [SubClassFeatureName.AWAKENED_MIND]: "Esprit éveillé",
  [SubClassFeatureName.ENTROPIC_WARD]: "Projection entropique",
  [SubClassFeatureName.THOUGHT_SHIELD]: "Bouclier mental",
  [SubClassFeatureName.CREATE_THRALL]: "Asservissement",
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
  [SubClassFeatureName.ABJURATION_SAVANT]: "Abjurateur érudit",
  [SubClassFeatureName.ARCANE_WARD]: "Potection magique",
  [SubClassFeatureName.PROJECTED_WARD]: "Tansmission de protection",
  [SubClassFeatureName.IMPROVED_ABJURATION]: "Abjuration améliorée",
  [SubClassFeatureName.SPELL_RESISTANCE]: "Résistance aux sorts",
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
  [SubClassFeatureName.CONJURATION_SAVANT]: "Incocateur érudit",
  [SubClassFeatureName.MINOR_CONJURATION]: "Invocation mineure",
  [SubClassFeatureName.BENING_TRANSPORTATION]: "Transportation bénigne",
  [SubClassFeatureName.FOCUSED_CONJURATION]: "Invocateur concentré",
  [SubClassFeatureName.DURABLE_SUMMONS]: "Invocations durables",
  [SubClassFeatureName.DIVINATION_SAVANT]: "Devin érudit",
  [SubClassFeatureName.PORTENT]: "Présage",
  [SubClassFeatureName.EXPERT_DIVINATION]: "Devin expert",
  [SubClassFeatureName.THE_THIRD_EYE]: "Troisième oeuil",
  [SubClassFeatureName.GREATER_PORTENT]: "Présage supérieur",
  [SubClassFeatureName.ENCHANTMENT_SAVANT]: "Enchanteur érudit",
  [SubClassFeatureName.HYPNOTIC_GAZE]: "Regard hypnotique",
  [SubClassFeatureName.INSTINCTIVE_CHARM]: "Charme instinctif",
  [SubClassFeatureName.SPLIT_ENCHANTMENT]: "Partage d'enchantement",
  [SubClassFeatureName.ALTER_MEMORIES]: "Modification des souvenirs",
  [SubClassFeatureName.EVOCATION_SAVANT]: "Évocatuer érudit",
  [SubClassFeatureName.SCULPT_SPELLS]: "Façonneur de sorts",
  [SubClassFeatureName.POTENT_CANTRIP]: "Tour de magie puissant",
  [SubClassFeatureName.EMPOWERED_EVOCATION]: "Évocation améliorée",
  [SubClassFeatureName.OVERCHANNEL]: "Surcharge magique",
  [SubClassFeatureName.ADJUST_DENSITY]: SubClassFeatureName.ADJUST_DENSITY,
  [SubClassFeatureName.GRAVITY_WELL]: SubClassFeatureName.GRAVITY_WELL,
  [SubClassFeatureName.VIOLENT_ATTRACTION]:
    SubClassFeatureName.VIOLENT_ATTRACTION,
  [SubClassFeatureName.EVENT_HORIZON]: SubClassFeatureName.EVENT_HORIZON,
  [SubClassFeatureName.ILLUSION_SAVANT]: "Illlusionniste érudit",
  [SubClassFeatureName.IMPROVED_MINOR_ILLUSION]: "Illusion mineure améliorée",
  [SubClassFeatureName.MALLEABLE_ILLUSIONS]: "Illusions malléables",
  [SubClassFeatureName.ILLUSORY_SELF]: "Double illusoire",
  [SubClassFeatureName.ILLUSORY_REALITY]: "Réalité illusoire",
  [SubClassFeatureName.NECROMANCY_SAVANT]: "Nécromancien érudit",
  [SubClassFeatureName.GRIM_HARVEST]: "Sinistre moisson",
  [SubClassFeatureName.UNDEAD_THRALLS]: "Serviteur morts-vivants",
  [SubClassFeatureName.INURED_TO_UNDEAD]: "Habitué à la mort",
  [SubClassFeatureName.COMMAND_UNDEAD]: "Contrôle des morts-vivants",
  [SubClassFeatureName.WIZARDLY_QUILL]: SubClassFeatureName.WIZARDLY_QUILL,
  [SubClassFeatureName.AWAKENED_SPELLBOOK]:
    SubClassFeatureName.AWAKENED_SPELLBOOK,
  [SubClassFeatureName.MANIFEST_MIND]: SubClassFeatureName.MANIFEST_MIND,
  [SubClassFeatureName.MASTER_SCIVINER]: SubClassFeatureName.MASTER_SCIVINER,
  [SubClassFeatureName.ONE_WITH_THE_WORLD]:
    SubClassFeatureName.ONE_WITH_THE_WORLD,
  [SubClassFeatureName.TRANSMUTATION_SAVANT]: "Transmuteur érudit",
  [SubClassFeatureName.MINOR_ALCHEMY]: "Alchimie mineure",
  [SubClassFeatureName.TRANSMUTERS_STONE]: "Pierre du transmuteur",
  [SubClassFeatureName.SHAPECHANGER]: "Métamorphe",
  [SubClassFeatureName.MASTER_TRANSMUTER]: "Maître transmuteur",
  [SubClassFeatureName.ARCANE_DEFLECTION]:
    SubClassFeatureName.ARCANE_DEFLECTION,
  [SubClassFeatureName.TACTICAL_WIT]: SubClassFeatureName.TACTICAL_WIT,
  [SubClassFeatureName.POWER_SURGE]: SubClassFeatureName.POWER_SURGE,
  [SubClassFeatureName.DURABLE_MAGIC]: SubClassFeatureName.DURABLE_MAGIC,
  [SubClassFeatureName.DEFLECTING_SHROUD]:
    SubClassFeatureName.DEFLECTING_SHROUD,
};
