import FeatText from "@/locales/interfaces/Character/FeatText";
import { Skill } from "~dtos/constants/skills";
import { Feat } from "~dtos/types/feats.type";
import { getSkillModifierText } from "../../utils/skillsUtils";
import SkillModifierRow from "../skillStatus/SkillModifierRow";

interface Props {
    readonly feats: Feat[];
    readonly skill: Skill;
    readonly lang: string;
    readonly featNames: FeatText;
    readonly iconSize?: "sm" | "md" | "lg";
    readonly displaySource?: boolean;
}

export default function SkillFeatModifier({ feats, skill, lang, featNames, iconSize = "md", displaySource = true }: Props) {
    const relevantFeats = feats.filter((feat) =>
        feat.skillAdvantage?.some((s) => s.name === skill.name),
    );

    if (relevantFeats.length === 0) {
        return null;
    }

    return (
        <>
            {relevantFeats.map((feat) => {
                const modifier = feat.skillAdvantage?.find((s) => s.name === skill.name);
                const label = getSkillModifierText(lang, modifier);
                const sourceName = (featNames[feat.name] ?? feat.name);

                return label ? (
                    <SkillModifierRow
                        key={`feat-modifier-${feat.name}`}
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
