import AttunementIcon from "@/assets/icons/Attunement.svg?react";
import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import { getRarityClassName } from "@/pages/dashboard/Equipment/utils/equipment-utils";
import Equipment from "~dtos/constants/equipment/equipment";
import { getEquipmentName } from "../Equipment/utils/equipmentUtils";

interface AbilityBonusSectionProps {
    readonly label: string;
    readonly total: number;
    readonly showPlus?: boolean;
    readonly items: Equipment[];
    readonly getScore: (item: Equipment) => number;
    readonly lang: string;
    readonly text: BuilderAbilityScoresText["summary"];
}

export default function AbilityBonusSection({ label, total, showPlus, items, getScore, lang, text }: AbilityBonusSectionProps) {
    return (
        <>
            <div className="table-row font-medium">
                <div className="py-1.25 table-cell border border-[#edeae8] px-2.5 align-middle leading-none">
                    {label}
                </div>
                <div className="w-17.5 p-1.25 table-cell border-b border-l-2 bg-[#fefefe] text-center">
                    {showPlus ? (
                        <span className="inline-flex items-center align-top text-[#12181c]">
                            <span className="text-[#75838b]" aria-label="plus">+</span>
                            <span>{total}</span>
                        </span>
                    ) : total}
                </div>
            </div>
            <div className="table-row-group border-b border-[#edeae8]">
                {items.map((item, i) => (
                    <div className="table-row text-xs" key={`increase-${item.name}-${i}`}>
                        <div className="pl-4.5 py-1.25 table-cell border-none px-2.5 align-middle leading-none text-[#75838b]">
                            <span className="cursor-pointer">
                                <span className={`gap-0.75 inline-flex items-center ${getRarityClassName(item.rarity)}`}>
                                    {getEquipmentName(item, lang, text.equipmentNames)}
                                    {item.requireAttunement.needsAttunement && <AttunementIcon className="size-3 shrink-0" />}
                                </span>
                            </span>
                        </div>
                        <div className="w-17.5 p-1.25 table-cell border-l-2 bg-[#fefefe] text-center align-middle text-[#75838b]">
                            {`(${showPlus ? '+' : ''}${getScore(item)})`}
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
