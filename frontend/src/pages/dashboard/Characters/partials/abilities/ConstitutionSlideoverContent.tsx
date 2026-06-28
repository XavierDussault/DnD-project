import { Ability } from "~dtos/enums/ability";
import AbilitySlideoverContent, { AbilitySlideoverProps } from "./AbilitySlideoverContent";

export default function ConstitutionSlideoverContent({ character, icon, text }: AbilitySlideoverProps) {
    const constitutionSlidoverText = text[Ability.CONSTITUTION];

    return (
        <AbilitySlideoverContent character={character} ability={Ability.CONSTITUTION} icon={icon} text={text} >
            <p>{constitutionSlidoverText.description}</p>
            <h4 id="ConstitutionChecks">{constitutionSlidoverText.constitutionChecks}</h4>
            <p>{constitutionSlidoverText.constitutionChecksDescription}</p>
            <p>{constitutionSlidoverText.tasks}</p>
            <ul>
                <li>{constitutionSlidoverText.holdBreath}</li>
                <li>{constitutionSlidoverText.marchForHours}</li>
                <li>{constitutionSlidoverText.notSleep}</li>
                <li>{constitutionSlidoverText.surviveWithoutFoodOrWater}</li>
                <li>{constitutionSlidoverText.drinkALot}</li>
            </ul>
            <h4 id="HitPoints">{constitutionSlidoverText.hitPoints}</h4>
            <p>{constitutionSlidoverText.modifier}</p>
            <p>{constitutionSlidoverText.modifierModification}</p>
        </AbilitySlideoverContent>
    )
}
