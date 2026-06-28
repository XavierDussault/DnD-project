import parse from "html-react-parser";
import { Ability } from "~dtos/enums/ability";
import AbilitySlideoverContent, { AbilitySlideoverProps } from "./AbilitySlideoverContent";


export default function DexteritySlideoverContent({ character, icon, text }: AbilitySlideoverProps) {
    const dexteritySlidoverText = text[Ability.DEXTERITY];

    return (
        <AbilitySlideoverContent character={character} ability={Ability.DEXTERITY} icon={icon} text={text}>
            <p>{dexteritySlidoverText.description}</p>
            <h4 id="DexterityChecks">{dexteritySlidoverText.dexterityChecks}</h4>
            <p>{dexteritySlidoverText.dexterityChecksDescription}</p>
            <h5 id="Acrobatics">{text.skills.Acrobatics}</h5>
            <p>{dexteritySlidoverText.acrobatics}</p>
            <h5 id="SleightofHand">{text.skills["Sleight of Hand"]}</h5>
            <p>{dexteritySlidoverText.sleightOfHand}</p>
            <h5 id="Stealth">{text.skills.Stealth}</h5>
            <p>{dexteritySlidoverText.stealth}</p>
            <h5 id="OtherDexterityChecks">{dexteritySlidoverText.otherDexterityChecks}</h5>
            <p>{dexteritySlidoverText.tasks}</p>
            <ul>
                <li>{dexteritySlidoverText.controlLaden}</li>
                <li>{dexteritySlidoverText.steer}</li>
                <li>{dexteritySlidoverText.pickLock}</li>
                <li>{dexteritySlidoverText.disableTrap}</li>
                <li>{dexteritySlidoverText.tieUp}</li>
                <li>{dexteritySlidoverText.untieBonds}</li>
                <li>{dexteritySlidoverText.playInstrument}</li>
                <li>{dexteritySlidoverText.craftObject}</li>
            </ul>
            <h4 id="AttackRollsandDamage">{dexteritySlidoverText.attackRollsandDamage}</h4>
            <p>{dexteritySlidoverText.addModifier}</p>
            <h4 id="ArmorClass">{dexteritySlidoverText.armorClass}</h4>
            <p>{dexteritySlidoverText.armorClassDescription}</p>
            <h4 id="Initiative">{dexteritySlidoverText.initiative}</h4>
            <p>{dexteritySlidoverText.initiativeDescription}</p>
            <blockquote>
                <p><strong>{dexteritySlidoverText.hiding}</strong></p>
                <p>{dexteritySlidoverText.whenToHide}</p>
                <p>{dexteritySlidoverText.cannotHide}</p>
                <p>{dexteritySlidoverText.combatHide}</p>
                <p>{parse(dexteritySlidoverText.passivePerception)}</p>
                <p>{dexteritySlidoverText.perceptionExample}</p>
                <p>{parse(dexteritySlidoverText.whatYouCanSee)}</p>
            </blockquote>
        </AbilitySlideoverContent>
    )
}
