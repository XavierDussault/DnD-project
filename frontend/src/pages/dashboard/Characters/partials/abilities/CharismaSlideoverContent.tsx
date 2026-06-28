import { Ability } from "~dtos/enums/ability";
import AbilitySlideoverContent, { AbilitySlideoverProps } from "./AbilitySlideoverContent";

export default function CharismaSlideoverContent({ character, icon, text }: AbilitySlideoverProps) {
    const charismaSlidoverText = text[Ability.CHARISMA];

    return (
        <AbilitySlideoverContent character={character} ability={Ability.CHARISMA} icon={icon} text={text}>
            <p>{charismaSlidoverText.description}</p>
            <h4 id="CharismaChecks">{charismaSlidoverText.charismaChecks}</h4>
            <p>{charismaSlidoverText.charismaChecksDescription}</p>
            <h5 id="Deception">{text.skills.Deception}</h5>
            <p>{charismaSlidoverText.deception}</p>
            <h5 id="Intimidation">{text.skills.Intimidation}</h5>
            <p>{charismaSlidoverText.intimidation}</p>
            <h5 id="Performance">{text.skills.Performance}</h5>
            <p>{charismaSlidoverText.performance}</p>
            <h5 id="Persuasion">{text.skills.Persuasion}</h5>
            <p>{charismaSlidoverText.persuasion}</p>
            <h5 id="OtherCharismaChecks">{charismaSlidoverText.otherCharismaChecks}</h5>
            <p>{charismaSlidoverText.tasks}</p>
            <ul>
                <li>{charismaSlidoverText.talkToPeople}</li>
                <li>{charismaSlidoverText.blendInCrowd}</li>
            </ul>
            <h4 id="SpellcastingAbility">{charismaSlidoverText.spellCastingAbility}</h4>
            <p>{charismaSlidoverText.spellCasters}</p>
        </AbilitySlideoverContent>
    )
}
