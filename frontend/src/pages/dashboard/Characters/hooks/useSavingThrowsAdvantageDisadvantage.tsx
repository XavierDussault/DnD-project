import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentItem, Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";
import { getReferenceFeat } from "~dtos/utils/speciesUtils";
import { isAbilityWithEquipmentDisadvantage } from "../../Equipment/utils/equipment-utils";
import useCharacterClasses from "./useCharacterClasses";

export default function useSavingThrowsAdvantageDisadvantage(
    character: Character,
    equippedItems: Inventory["items"],
) {
    const characterClasses = useCharacterClasses(character);

    return useMemo(() => {
        const hasItemAdvantage = (item: EquipmentItem) => {
            const equipment = getReferenceEquipment(item);
            return (
                equipment?.spellSavingThrowAdvantage || equipment?.spellAndMagicAdvantage
            );
        };

        const hasItemBonus = (item: EquipmentItem) => {
            const equipment = getReferenceEquipment(item);
            return (
                equipment?.savingThrowBonus
            );
        };

        const hasItemDisadvantage = (item: EquipmentItem) => {
            const equipment = getReferenceEquipment(item);
            return isAbilityWithEquipmentDisadvantage(character, Ability.DEXTERITY, equipment) || isAbilityWithEquipmentDisadvantage(character, Ability.STRENGTH, equipment);
        };

        const advantageItems = equippedItems
            .filter(hasItemAdvantage)
            .map(getReferenceEquipment)
            .filter((e) => e !== null);

        const disadvantageItems = equippedItems
            .filter(hasItemDisadvantage)
            .map(getReferenceEquipment)
            .filter((e) => e !== null);

        const bonusItems = equippedItems
            .filter(hasItemBonus)
            .map(getReferenceEquipment)
            .filter((e) => e !== null);

        const classFeatures = characterClasses.flatMap((c) => c.unlockedFeatures);

        const advantageClassFeatures = classFeatures.filter(
            (feature) => feature.savingThrowAdvantage?.length,
        );

        const featChoices = [
            character.choices.classSelection,
            character.choices.species,
        ]
            .flat()
            .filter((choice) => choice.id.includes("feats."));

        const resolvedFeats = featChoices
            .map((choice) => getReferenceFeat(choice.value))
            .filter((feat) => feat !== undefined);

        const advantageFeats = resolvedFeats.filter(
            (feat) => feat.savingThrowAdvantage?.length,
        );

        return {
            advantageItems,
            disadvantageItems,
            advantageClassFeatures,
            advantageFeats,
            bonusItems,
            hasAdvantage:
                advantageItems.length > 0 ||
                advantageClassFeatures.length > 0 ||
                advantageFeats.length > 0,
            hasDisadvantage: disadvantageItems.length > 0,
            hasItemBonus: bonusItems.length > 0,
        };
    }, [equippedItems, characterClasses, character]);
}
