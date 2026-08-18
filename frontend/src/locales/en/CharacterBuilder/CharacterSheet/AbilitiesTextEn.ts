import AbilitiesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/AbilitiesText";
import { AbilityTextEn } from "../../Character/AbilityTextEn";
import { SkillNameTextEn } from "../../Character/SkillNameTextEn";
import { AbilityScoreSummaryTextEn } from "../AbilityScores/AbilityScoreSummaryTextEn";

export const AbilitiesTextEn: AbilitiesText = {
  abilityNames: AbilityTextEn,
  skills: SkillNameTextEn,
  abilityScoreSummary: AbilityScoreSummaryTextEn,
  Strength: {
    description:
      "Strength measures bodily power, athletic training, and the extent to which you can exert raw physical force.",
    strengthChecks: "Strength Checks",
    strengthChecksDescription:
      "A Strength check can model any attempt to lift, push, pull, or break something, to force your body through a space, or to otherwise apply brute force to a situation. The Athletics skill reflects aptitude in certain kinds of Strength checks.",
    athletics:
      "Your Strength (Athletics) check covers difficult situations you encounter while climbing, jumping, or swimming. Examples include the following activities:",
    climbing:
      "You attempt to climb a sheer or slippery cliff, avoid hazards while scaling a wall, or cling to a surface while something is trying to knock you off.",
    jumping:
      "You try to jump an unusually long distance or pull off a stunt midjump.",
    swimming:
      "You struggle to swim or stay afloat in treacherous currents, storm-tossed waves, or areas of thick seaweed. Or another creature tries to push or pull you underwater or otherwise interfere with your swimming.",
    otherStrengthChecks: "Other Strength Checks",
    tasks:
      "The DM might also call for a Strength check when you try to accomplish tasks like the following:",
    openDoors: "Force open a stuck, locked, or barred door",
    breakObjects: "Break free of bonds",
    passSmallPassages: "Push through a tunnel that is too small",
    hangTough: "Hang on to a wagon while being dragged behind it",
    tipStatue: "Tip over a statue",
    stopBoulder: "Keep a boulder from rolling",
    attackRollsandDamage: "Attack Rolls and Damage",
    addModifier:
      "You add your Strength modifier to your attack roll and your damage roll when attacking with a melee weapon such as a mace, a battleaxe, or a javelin. You use melee weapons to make melee attacks in hand-to-hand combat, and some of them can be thrown to make a ranged attack.",
    liftingandCarrying: "Lifting and Carrying",
    liftingLimit:
      "Your Strength score determines the amount of weight you can bear. The following terms define what you can lift or carry.",
    carryingLimit:
      "<strong>Carrying Capacity.</strong> Your carrying capacity is your Strength score multiplied by 15. This is the weight (in pounds) that you can carry, which is high enough that most characters don't usually have to worry about it.",
    pushingDragLift:
      "<strong>Push, Drag, or Lift.</strong> You can push, drag, or lift a weight in pounds up to twice your carrying capacity (or 30 times your Strength score). While pushing or dragging weight in excess of your carrying capacity, your speed drops to 5 feet.",
    sizeStrength:
      "<strong>Size and Strength.</strong> Larger creatures can bear more weight, whereas Tiny creatures can carry less. For each size category above Medium, double the creature's carrying capacity and the amount it can push, drag, or lift. For a Tiny creature, halve these weights.",
    variantEncumbrance: "Variant: Encumbrance",
    simpleRules:
      "The rules for lifting and carrying are intentionally simple. Here is a variant if you are looking for more detailed rules for determining how a character is hindered by the weight of equipment.",
    emcumbranceRules:
      "If you carry weight in excess of 5 times your Strength score, you are <strong>encumbered</strong>, which means your speed drops by 10 feet.",
    overEncumbered:
      "If you carry weight in excess of 10 times your Strength score, up to your maximum carrying capacity, you are instead <strong>heavily encumbered</strong>, which means your speed drops by 20 feet and you have disadvantage on ability checks, attack rolls, and saving throws that use Strength, Dexterity, or Constitution.",
  },
  Dexterity: {
    description: "Dexterity measures agility, reflexes, and balance.",
    dexterityChecks: "Dexterity Checks",
    dexterityChecksDescription:
      "A Dexterity check can model any attempt to move nimbly, quickly, or quietly, or to keep from falling on tricky footing. The Acrobatics, Sleight of Hand, and Stealth skills reflect aptitude in certain kinds of Dexterity checks.",
    acrobatics:
      "Your Dexterity (Acrobatics) check covers your attempt to stay on your feet in a tricky situation, such as when you're trying to run across a sheet of ice, balance on a tightrope, or stay upright on a rocking ship's deck. The DM might also call for a Dexterity (Acrobatics) check to see if you can perform acrobatic stunts, including dives, rolls, somersaults, and flips.",
    sleightOfHand:
      "Whenever you attempt an act of legerdemain or manual trickery, such as planting something on someone else or concealing an object on your person, make a Dexterity (Sleight of Hand) check. The DM might also call for a Dexterity (Sleight of Hand) check to determine whether you can lift a coin purse off another person or slip something out of another person's pocket.",
    stealth:
      "Make a Dexterity (Stealth) check when you attempt to conceal yourself from enemies, slink past guards, slip away without being noticed, or sneak up on someone without being seen or heard.",
    otherDexterityChecks: "Other Dexterity Checks",
    tasks:
      "The DM might call for a Dexterity check when you try to accomplish tasks like the following:",
    controlLaden: "Control a heavily laden cart on a steep descent",
    steer: "Steer a chariot around a tight turn",
    pickLock: "Pick a lock",
    disableTrap: "Disable a trap",
    tieUp: "Tie up a prisoner",
    untieBonds: "Wriggle free of bonds",
    playInstrument: "Play a stringed instrument",
    craftObject: "Craft a small or detailed object",
    attackRollsandDamage: "Attack Rolls and Damage",
    addModifier:
      "You add your Dexterity modifier to your attack roll and your damage roll when attacking with a ranged weapon, such as a sling or a longbow. You can also add your Dexterity modifier to your attack roll and your damage roll when attacking with a melee weapon that has the finesse property, such as a dagger or a rapier.",
    armorClass: "Armor Class",
    armorClassDescription:
      "Depending on the armor you wear, you might add some or all of your Dexterity modifier to your Armor Class.",
    initiative: "Initiative",
    initiativeDescription:
      "At the beginning of every combat, you roll initiative by making a Dexterity check. Initiative determines the order of creatures' turns in combat.",
    hiding: "Hiding",
    whenToHide:
      "The DM decides when circumstances are appropriate for hiding. When you try to hide, make a Dexterity (Stealth) check. Until you are discovered or you stop hiding, that check's total is contested by the Wisdom (Perception) check of any creature that actively searches for signs of your presence.",
    cannotHide:
      "You can't hide from a creature that can see you clearly, and you give away your position if you make noise, such as shouting a warning or knocking over a vase. An invisible creature can always try to hide. Signs of its passage might still be noticed, and it does have to stay quiet.",
    combatHide:
      "In combat, most creatures stay alert for signs of danger all around, so if you come out of hiding and approach a creature, it usually sees you. However, under certain circumstances, the DM might allow you to stay hidden as you approach a creature that is distracted, allowing you to gain advantage on an attack roll before you are seen.",
    passivePerception:
      "<strong>Passive Perception.</strong> When you hide, there's a chance someone will notice you even if they aren't searching. To determine whether such a creature notices you, the DM compares your Dexterity (Stealth) check with that creature's passive Wisdom (Perception) score, which equals 10 + the creature's Wisdom modifier, as well as any other bonuses or penalties. If the creature has advantage, add 5. For disadvantage, subtract 5.",
    perceptionExample:
      "For example, if a 1st-level character (with a proficiency bonus of +2) has a Wisdom of 15 (a +2 modifier) and proficiency in Perception, he or she has a passive Wisdom (Perception) of 14.",
    whatYouCanSee:
      "<strong>What Can You See?</strong> One of the main factors in determining whether you can find a hidden creature or object is how well you can see in an area, which might be <strong>lightly</strong> or <strong>heavily obscured&nbsp;</strong>.",
  },
  Constitution: {
    description: "Constitution measures health, stamina, and vital force.",
    constitutionChecks: "Constitution Checks",
    constitutionChecksDescription:
      "Constitution checks are uncommon, and no skills apply to Constitution checks, because the endurance this ability represents is largely passive rather than involving a specific effort on the part of a character or monster. A Constitution check can model your attempt to push beyond normal limits, however.",
    tasks:
      "The DM might call for a Constitution check when you try to accomplish tasks like the following:",
    holdBreath: "Hold your breath",
    marchForHours: "March or labor for hours without rest",
    notSleep: "Go without sleep",
    surviveWithoutFoodOrWater: "Survive without food or water",
    drinkALot: "Quaff an entire stein of ale in one go",
    hitPoints: "Hit Points",
    modifier:
      "Your Constitution modifier contributes to your hit points. Typically, you add your Constitution modifier to each Hit Die you roll for your hit points.",
    modifierModification:
      "If your Constitution modifier changes, your hit point maximum changes as well, as though you had the new modifier from 1st level. For example, if you raise your Constitution score when you reach 4th level and your Constitution modifier increases from +1 to +2, you adjust your hit point maximum as though the modifier had always been +2. So you add 3 hit points for your first three levels, and then roll your hit points for 4th level using your new modifier. Or if you're 7th level and some effect lowers your Constitution score so as to reduce your Constitution modifier by 1, your hit point maximum is reduced by 7.",
  },
  Intelligence: {
    description:
      "Intelligence measures mental acuity, accuracy of recall, and the ability to reason.",
    intelligenceChecks: "Intelligence Checks",
    intelligenceChecksDescription:
      "An Intelligence check can model any attempt to draw on knowledge, recall facts, or solve problems. The Arcana, History, Investigation, Nature, and Religion skills reflect aptitude in certain kinds of Intelligence checks.",
    arcana:
      "Your Intelligence (Arcana) check measures your ability to recall lore about spells, magic items, eldritch symbols, magical traditions, the planes of existence, and the inhabitants of those planes.",
    history:
      "Your Intelligence (History) check measures your ability to recall lore about historical events, legendary people, ancient kingdoms, past disputes, recent wars, and lost civilizations.",
    investigation:
      "When you look around for clues and make deductions based on those clues, you make an Intelligence (Investigation) check. You might deduce the location of a hidden object, discern from the appearance of a wound what kind of weapon dealt it, or determine the weakest point in a tunnel that could cause it to collapse. Poring through ancient scrolls in search of a hidden fragment of knowledge might also call for an Intelligence (Investigation) check.",
    nature:
      "Your Intelligence (Nature) check measures your ability to recall lore about terrain, plants and animals, the weather, and natural cycles.",
    religion:
      "Your Intelligence (Religion) check measures your ability to recall lore about deities, rites and prayers, religious hierarchies, holy symbols, and the practices of secret cults.",
    otherIntelligenceChecks: "Other Intelligence Checks",
    tasks:
      "The DM might call for an Intelligence check when you try to accomplish tasks like the following:",
    communicate: "Communicate with a creature without using words",
    estimateValue: "Estimate the value of a precious item",
    createDisguise: "Pull together a disguise to pass as a city guard",
    forgeDocument: "Forge a document",
    recallLore: "Recall lore about a craft or trade",
    winGameOfSkills: "Win a game of skill",
    spellCastingAbility: "Spellcasting Ability",
    spellCasters:
      "Artificers, some Blood Hunters, and Wizards use Intelligence as their spellcasting ability, which helps determine the saving throw DCs of spells they cast.",
  },
  Wisdom: {
    description:
      "Wisdom reflects how attuned you are to the world around you and represents perceptiveness and intuition.",
    wisdomChecks: "Wisdom Checks",
    wisdomChecksDescription:
      "A Wisdom check might reflect an effort to read body language, understand someone’s feelings, notice things about the environment, or care for an injured person. The Animal Handling, Insight, Medicine, Perception, and Survival skills reflect aptitude in certain kinds of Wisdom checks.",
    animalHandling:
      "When there is any question whether you can calm down a domesticated animal, keep a mount from getting spooked, or intuit an animal’s intentions, the DM might call for a Wisdom (Animal Handling) check. You also make a Wisdom (Animal Handling) check to control your mount when you attempt a risky maneuver.",
    insight:
      "Your Wisdom (Insight) check decides whether you can determine the true intentions of a creature, such as when searching out a lie or predicting someone’s next move. Doing so involves gleaning clues from body language, speech habits, and changes in mannerisms.",
    medicine:
      "A Wisdom (Medicine) check lets you try to stabilize a dying companion or diagnose an illness.",
    perception:
      "Your Wisdom (Perception) check lets you spot, hear, or otherwise detect the presence of something. It measures your general awareness of your surroundings and the keenness of your senses.",
    findingHiddenObject: "Finding a Hidden Object",
    lookForObject:
      "When your character searches for a hidden object such as a secret door or a trap, the DM typically asks you to make a Wisdom (Perception) check. Such a check can be used to find hidden details or other information and clues that you might otherwise overlook.",
    describeObject:
      "In most cases, you need to describe where you are looking in order for the DM to determine your chance of success. For example, a key is hidden beneath a set of folded clothes in the top drawer of a bureau. If you tell the DM that you pace around the room, looking at the walls and furniture for clues, you have no chance of finding the key, regardless of your Wisdom (Perception) check result. You would have to specify that you were opening the drawers or searching the bureau in order to have any chance of success.",
    survival:
      "The DM might ask you to make a Wisdom (Survival) check to follow tracks, hunt wild game, guide your group through frozen wastelands, identify signs that owlbears live nearby, predict the weather, or avoid quicksand and other natural hazards.",
    otherWisdomChecks: "Other Wisdom Checks",
    tasks:
      "The DM might call for a Wisdom check when you try to accomplish tasks like the following:",
    gutFeeling: "Get a gut feeling about what course of action to follow",
    discernElement:
      "Discern whether a seemingly dead or living creature is undead",
    spellCastingAbility: "Spellcasting Ability",
    spellCasters:
      "Clerics, Druids, Rangers, and some Blood Hunters use Wisdom as their spellcasting ability, which helps determine the saving throw DCs of spells they cast.",
  },
  Charisma: {
    description:
      "Charisma measures your ability to interact effectively with others. It includes such factors as confidence and eloquence, and it can represent a charming or commanding personality.",
    charismaChecks: "Charisma Checks",
    charismaChecksDescription:
      "A Charisma check might arise when you try to influence or entertain others, when you try to make an impression or tell a convincing lie, or when you are navigating a tricky social situation. The Deception, Intimidation, Performance, and Persuasion skills reflect aptitude in certain kinds of Charisma checks.",
    deception:
      "Your Charisma (Deception) check determines whether you can convincingly hide the truth, either verbally or through your actions. This deception can encompass everything from misleading others through ambiguity to telling outright lies. Typical situations include trying to fast-talk a guard, con a merchant, earn money through gambling, pass yourself off in a disguise, dull someone's suspicions with false assurances, or maintain a straight face while telling a blatant lie.",
    intimidation:
      "When you attempt to influence someone through overt threats, hostile actions, and physical violence, the DM might ask you to make a Charisma (Intimidation) check. Examples include trying to pry information out of a prisoner, convincing street thugs to back down from a confrontation, or using the edge of a broken bottle to convince a sneering vizier to reconsider a decision.",
    performance:
      "Your Charisma (Performance) check determines how well you can delight an audience with music, dance, acting, storytelling, or some other form of entertainment.",
    persuasion:
      "When you attempt to influence someone or a group of people with tact, social graces, or good nature, the DM might ask you to make a Charisma (Persuasion) check. Typically, you use persuasion when acting in good faith, to foster friendships, make cordial requests, or exhibit proper etiquette. Examples of persuading others include convincing a chamberlain to let your party see the king, negotiating peace between warring tribes, or inspiring a crowd of townsfolk.",
    otherCharismaChecks: "Other Charisma Checks",
    tasks:
      "The DM might call for a Charisma check when you try to accomplish tasks like the following:",
    talkToPeople:
      "Find the best person to talk to for news, rumors, and gossip",
    blendInCrowd:
      "Blend into a crowd to get the sense of key topics of conversation",
    spellCastingAbility: "Spellcasting Ability",
    spellCasters:
      "Bards, Paladins, Sorcerers, and Warlocks use Charisma as their spellcasting ability, which helps determine the saving throw DCs of spells they cast.",
  },
};
