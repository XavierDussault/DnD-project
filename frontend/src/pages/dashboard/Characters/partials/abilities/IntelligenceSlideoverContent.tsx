import { Ability } from "~dtos/enums/ability";
import AbilitySlideoverContent, { AbilitySlideoverProps } from "./AbilitySlideoverContent";

export default function IntelligenceSlideoverContent({ character, icon, text }: AbilitySlideoverProps) {
    const intelligenceSlidoverText = text[Ability.INTELLIGENCE];

    return (
        <AbilitySlideoverContent character={character} ability={Ability.INTELLIGENCE} icon={icon} text={text} >
            <p>{intelligenceSlidoverText.description}</p>
            <h4 id="IntelligenceChecks">{intelligenceSlidoverText.intelligenceChecks}</h4>
            <p>{intelligenceSlidoverText.intelligenceChecksDescription}</p>
            <h5 id="Arcana">{text.skills.Arcana}</h5>
            <p>{intelligenceSlidoverText.arcana}</p>
            <h5 id="History">{text.skills.History}</h5>
            <p>{intelligenceSlidoverText.history}</p>
            <h5 id="Investigation">{text.skills.Investigation}</h5>
            <p>{intelligenceSlidoverText.investigation}</p>
            <h5 id="Nature">{text.skills.Nature}</h5>
            <p>{intelligenceSlidoverText.nature}</p>
            <h5 id="Religion">{text.skills.Religion}</h5>
            <p>{intelligenceSlidoverText.religion}</p>
            <h5 id="OtherIntelligenceChecks">{intelligenceSlidoverText.otherIntelligenceChecks}</h5>
            <p>{intelligenceSlidoverText.tasks}</p>
            <ul>
                <li>{intelligenceSlidoverText.communicate}</li>
                <li>{intelligenceSlidoverText.estimateValue}</li>
                <li>{intelligenceSlidoverText.createDisguise}</li>
                <li>{intelligenceSlidoverText.forgeDocument}</li>
                <li>{intelligenceSlidoverText.recallLore}</li>
                <li>{intelligenceSlidoverText.winGameOfSkills}</li>
            </ul>
            <h4 id="SpellcastingAbility">{intelligenceSlidoverText.spellCastingAbility}</h4>
            <p>{intelligenceSlidoverText.spellCasters}</p>
        </AbilitySlideoverContent>
    )
}
