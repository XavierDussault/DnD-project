import ClassFeatureText from "@/locales/interfaces/Character/ClassFeatureText";
import { Feature } from "~dtos/constants/classes/character-class";
import { Skill } from "~dtos/constants/skills";
import { getSkillModifierText } from "../../utils/skillsUtils";
import SkillModifierRow from "../skillStatus/SkillModifierRow";

interface Props {
    readonly classFeatures: Feature[];
    readonly skill: Skill;
    readonly lang: string;
    readonly classFeatureNames: ClassFeatureText;
    readonly iconSize?: "sm" | "md" | "lg";
    readonly displaySource?: boolean;
}

export default function SkillClassFeatureModifier({ classFeatures, skill, lang, classFeatureNames, iconSize = "md", displaySource = true }: Props) {
    const relevantFeatures = classFeatures.filter((feature) =>
        feature.skillAdvantage?.some((s) => s.name === skill.name),
    );

    if (relevantFeatures.length === 0) {
        return null;
    }

    return (
        <>
            {relevantFeatures.map((feature) => {
                const modifier = feature.skillAdvantage?.find((s) => s.name === skill.name);
                const label = getSkillModifierText(lang, modifier);
                const sourceName = (classFeatureNames[feature.name] ?? feature.name);

                return label ? (
                    <SkillModifierRow
                        key={`class-feature-modifier-${feature.name}`}
                        hasAdvantage={true}
                        label={label}
                        source={sourceName}
                        iconSize={iconSize}
                        displaySource={displaySource}
                    />
                ) : null;
            })}
        </>
    );
}
