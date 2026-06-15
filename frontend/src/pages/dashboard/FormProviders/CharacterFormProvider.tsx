import { FormProvider } from "@/components/Base/Form";
import { ReactNode, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Character, CharacterUpdatable } from "~dtos/dto/character-dto";
import { AdvancementType } from "~dtos/enums/advancement-type";
import { EncumbraceType } from "~dtos/enums/encumbrance-type";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";

interface Props {
    readonly character?: Character;
    readonly children: ReactNode;
}
export default function CharacterFormProvider({ character=undefined, children }: Readonly<Props>) {

    const formProps = useForm<CharacterUpdatable>({
        values: character
            ? {
                ...character,
            }
            : {
                name: "",
                xp: 0,
                preferences: {
                    advancementType: AdvancementType.XP,
                    hitPointType: HitPointsManagement.FIXED,
                    encumbranceType: EncumbraceType.USE,
                    coinWeight: false,
                },
                healthPoints: { rolledHp: 1, hpModifier: 2, overrideHp: 0 },
                choices: {
                    classSelection: [],
                    background: [],
                    species: [],
                    abilityScores: [],
                    equipment: [],
                },
                spells: [],
                spellbook: [],
                characteristics: {},
                notes: {},
                abilityScores: {
                    Charisma: { bonus: 0 },
                    Constitution: { bonus: 0 },
                    Dexterity: { bonus: 0 },
                    Intelligence: { bonus: 0 },
                    Strength: { bonus: 0 },
                    Wisdom: { bonus: 0 },
                },
                diceGroups: [],
            },
    });

    useEffect(() => {
        if (character) {
            formProps.reset({ ...character });
        }
    }, [character, formProps]);

    return <FormProvider props={formProps}>{children}</FormProvider>
}
