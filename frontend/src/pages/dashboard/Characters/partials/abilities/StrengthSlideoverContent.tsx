import parse from "html-react-parser";
import { Ability } from "~dtos/enums/ability";
import AbilitySlideoverContent, { AbilitySlideoverProps } from "./AbilitySlideoverContent";


export default function StrengthSlideoverContent({ character, icon, text }: AbilitySlideoverProps) {
    const strengthSlidoverText = text[Ability.STRENGTH];

    return (
        <AbilitySlideoverContent character={character} ability={Ability.STRENGTH} icon={icon} text={text}>
            <p>{strengthSlidoverText.description}</p>
            <h4>{strengthSlidoverText.strengthChecks}</h4>
            <p>{strengthSlidoverText.strengthChecksDescription}</p>
            <h5 id="Athletics">{text.skills.Athletics}</h5>
            <p>{strengthSlidoverText.athletics}</p>
            <ul>
                <li>{strengthSlidoverText.climbing}</li>
                <li>{strengthSlidoverText.jumping}</li>
                <li>{strengthSlidoverText.swimming}</li>
            </ul>
            <h5 id="OtherStrengthChecks">{strengthSlidoverText.otherStrengthChecks}</h5>
            <p>{strengthSlidoverText.tasks}</p>
            <ul>
                <li>{strengthSlidoverText.openDoors}</li>
                <li>{strengthSlidoverText.breakObjects}</li>
                <li>{strengthSlidoverText.passSmallPassages}</li>
                <li>{strengthSlidoverText.hangTough}</li>
                <li>{strengthSlidoverText.tipStatue}</li>
                <li>{strengthSlidoverText.stopBoulder}</li>
            </ul>
            <h4 id="AttackRollsandDamage">{strengthSlidoverText.attackRollsandDamage}</h4>
            <p>{strengthSlidoverText.addModifier}</p>
            <h4 id="LiftingandCarrying">{strengthSlidoverText.liftingandCarrying}</h4>
            <p>{strengthSlidoverText.liftingLimit}</p>
            <p>{parse(strengthSlidoverText.carryingLimit)}</p>
            <p>{parse(strengthSlidoverText.pushingDragLift)}</p>
            <p>{parse(strengthSlidoverText.sizeStrength)}</p>
            <h4 id="VariantEncumbrance">{strengthSlidoverText.variantEncumbrance}</h4>
            <p>{strengthSlidoverText.simpleRules}</p>
            <p>{parse(strengthSlidoverText.emcumbranceRules)}</p>
            <p>{parse(strengthSlidoverText.overEncumbered)}</p>
        </AbilitySlideoverContent>
    )
}
