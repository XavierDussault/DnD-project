import InitiativeText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/InitiativeText";

export const InitiativeTextEn: InitiativeText = {
  label: "Initiative",
  slideover: {
    scoreCalculationDescription:
      "Initiative scores can replace rolls at your DM's discretion. Your initiative score equals 10 plus your DEX modifier.",
    initiativeScore: "Initiative Score",
    withAdvantage: "With Advantage",
    withDisadvantage: "With Disadvantage",
    objective:
      "Initiative determines the order of turns during combat. When combat starts, every participant rolls Initiative; they make a Dexterity check that determines their place in the Initiative order. The DM rolls for monsters.",
    surprise:
      "<strong><em>Surprise.</em></strong> If a combatant is surprised by combat starting, that combatant has Disadvantage on their Initiative roll. For example, if an ambusher starts combat while hidden from a foe who is unaware that combat is starting, that foe is surprised.",
    order:
      "<strong><em>Initiative Order.</em></strong> A combatant’s check total is called their Initiative count, or Initiative for short. The DM ranks the combatants, from highest to lowest Initiative. This is the order in which they act during each round. The Initiative order remains the same from round to round.",
    ties: "<strong><em>Ties.</em></strong> If a tie occurs, the DM decides the order among tied monsters, and the players decide the order among tied characters. The DM decides the order if the tie is between a monster and a player character.",
    replacementRule:
      "Sometimes a DM might have combatants use their Initiative scores instead of rolling Initiative. Your Initiative score equals 10 plus your Dexterity modifier. If you have Advantage on Initiative rolls, increase your Initiative score by 5. If you have Disadvantage on those rolls, decrease that score by 5.",
  },
};
