import { Ability } from "~dtos/enums/ability";

interface IncreaseRow {
    score: number;
    label: string;
}

interface AbilityIncreaseRowsProps {
    readonly increases: IncreaseRow[];
    readonly ability: Ability;
}

export function AbilityIncreaseRows({ increases, ability }: AbilityIncreaseRowsProps) {
    return increases.map((increase, i) => (
        <div className="table-row text-xs" key={`increase-${ability}-${i}`}>
            <div className="pl-4.5 py-1.25 table-cell border-none px-2.5 align-middle leading-none text-[#75838b]">
                <span className="text-[#75838b]">{increase.label}</span>
            </div>
            <div className="w-17.5 p-1.25 table-cell border-l-2 bg-[#fefefe] text-center align-middle text-[#75838b]">
                {`(+${increase.score})`}
            </div>
        </div>
    ));
}
