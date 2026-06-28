import { Ability } from "~dtos/enums/ability";
import AbilitySlideoverContent, { AbilitySlideoverProps } from "./AbilitySlideoverContent";


export default function WisdomSlideoverContent({ character, icon, text }: AbilitySlideoverProps) {
    const wisdomSlidoverText = text[Ability.WISDOM];

    return (
        <AbilitySlideoverContent character={character} ability={Ability.WISDOM} icon={icon} text={text}>
            <p>{wisdomSlidoverText.description}</p>
            <h4 id="WisdomChecks">{wisdomSlidoverText.wisdomChecks}</h4>
            <p>{wisdomSlidoverText.wisdomChecksDescription}</p>
            <h5 id="AnimalHandling">{text.skills["Animal Handling"]}</h5>
            <p>{wisdomSlidoverText.animalHandling}</p>
            <h5 id="Insight">{text.skills.Insight}</h5>
            <p>{wisdomSlidoverText.insight}</p>
            <h5 id="Medicine">{text.skills.Medicine}</h5>
            <p>{wisdomSlidoverText.medicine}</p>
            <h5 id="Perception">{text.skills.Perception}</h5>
            <p>{wisdomSlidoverText.perception}</p>
            <aside>
                <blockquote>
                    <p id="finding-a-hidden-object"><strong>{wisdomSlidoverText.findingHiddenObject}</strong></p>
                    <p>{wisdomSlidoverText.lookForObject}</p>
                    <p>{wisdomSlidoverText.describeObject}</p>
                </blockquote>
            </aside>
            <h5 id="Survival">{text.skills.Survival}</h5>
            <p>{wisdomSlidoverText.survival}</p>
            <h5 id="OtherWisdomChecks">{wisdomSlidoverText.otherWisdomChecks}</h5>
            <p>{wisdomSlidoverText.tasks}</p>
            <ul>
                <li>{wisdomSlidoverText.gutFeeling}</li>
                <li>{wisdomSlidoverText.discernElement}</li>
            </ul>
            <h4 id="SpellcastingAbility">{wisdomSlidoverText.spellCastingAbility}</h4>
            <p>{wisdomSlidoverText.spellCasters}</p>
        </AbilitySlideoverContent>
    )
}
