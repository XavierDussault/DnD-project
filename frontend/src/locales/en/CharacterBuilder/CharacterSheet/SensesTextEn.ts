import SensesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/SensesText";
import { SightTypeTextEn } from "./SightTypeTextEn";

export const SensesTextEn: SensesText = {
  manage: "Manage",
  senses: "Senses",
  additionalSenses: "Additional Senses Types",
  feet: "ft.",
  passivePerception: "Passive Perception",
  passiveInvestigation: "Passive Investigation",
  passiveInsight: "Passive Insight",
  sightsTypes: SightTypeTextEn,
  form: {
    customizationTitle: "Customize",
    sourcePlaceholder: "Enter Source Notes...",
    distance: "Distance (ft.)",
    scorePlaceholder: "Score",
    passivePerception: "Override Passive Perception",
    passiveInvestigation: "Override Passive Investigation",
    passiveInsight: "Override Passive Insight",
  },
  passiveChecks: "Passive Checks",
  passiveChecksDescription:
    "A passive check is a special kind of ability check that doesn't involve any die rolls. Such a check can represent the average result for a task done repeatedly, such as searching for secret doors over and over again, or can be used when the DM wants to secretly determine whether the characters succeed at something without rolling dice, such as noticing a hidden monster.",
  specialSenses: "Special senses are described below.",
  blindsightDescription:
    "A monster with blindsight can perceive its surroundings without relying on sight, within a specific radius.",
  eyelessCreatures:
    "Creatures without eyes, such as grimlocks and gray oozes, typically have this special sense, as do creatures with echolocation or heightened senses, such as bats and true dragons.",
  naturallyBlindMonster:
    "If a monster is naturally blind, it has a parenthetical note to this effect, indicating that the radius of its blindsight defines the maximum range of its perception.",
  darkvisionDescription:
    "A monster with darkvision can see in the dark within a specific radius. The monster can see in dim light within the radius as if it were bright light, and in darkness as if it were dim light. The monster can't discern color in darkness, only shades of gray. Many creatures that live underground have this special sense.",
  tremorsenseDescription:
    "A monster with tremorsense can detect and pinpoint the origin of vibrations within a specific radius, provided that the monster and the source of the vibrations are in contact with the same ground or substance.",
  tremorsenseUsage:
    "Tremorsense can't be used to detect flying or incorporeal creatures. Many burrowing creatures, such as ankhegs, have this special sense.",
  truesightDescription:
    "A monster with truesight can, out to a specific range, see in normal and magical darkness, see invisible creatures and objects, automatically detect visual illusions and succeed on saving throws against them, and perceive the original form of a shapechanger or a creature that is transformed by magic. Furthermore, the monster can see into the Ethereal Plane within the same range.",
};
