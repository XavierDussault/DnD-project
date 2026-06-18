import clsx from "clsx";
import RollModifier from "../skillStatus/RollModifier";

interface Props {
    readonly hasAdvantage: boolean;
    readonly label?: string | null;
    readonly source: string;
    readonly sourceClassName?: string;
}

export default function SkillModifierRow({ hasAdvantage, label, source, sourceClassName }: Props) {
    return (
        <div className="my-1.25">
            <RollModifier
                hasAdvantage={hasAdvantage}
                hasDisadvantage={!hasAdvantage}
                className="size-4.5 inline-flex align-middle"
            />
            {label && <span className="ml-1 inline">{label}</span>}
            <span className="ml-1.25 whitespace-nowrap">
                {"("}
                <span className={clsx("inline-flex items-center", sourceClassName)}>
                    {source}
                </span>
                {")"}
            </span>
        </div>
    );
}
