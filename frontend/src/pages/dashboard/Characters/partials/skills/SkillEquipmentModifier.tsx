import { AllEquipmentNamesText } from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { getEquipmentName } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import {
  getRarityClassName,
  hasEquipmentDisadvantage,
} from "@/pages/dashboard/Equipment/utils/equipment-utils";
import Equipment from "~dtos/constants/equipment/equipment";
import { Skill } from "~dtos/constants/skills";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { getSkillModifierText } from "../../utils/skillsUtils";
import SkillModifierRow from "../skillStatus/SkillModifierRow";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equipments: Equipment[];
  readonly skill: Skill;
  readonly advantage: boolean;
  readonly equipmentNames: AllEquipmentNamesText;
  readonly equipmentDisadvantage: string;
  readonly lang: string;
  readonly bonus?: number;
}

export default function SkillEquipmentModifier({
  character,
  characterSheet,
  equipments,
  skill,
  advantage,
  lang,
  equipmentNames,
  equipmentDisadvantage,
  bonus,
}: Props) {
  return (
    equipments.length > 0 &&
    equipments.map((item) => {
      const skillModifier = (
        advantage ? item.skillAdvantage : item.skillDisadvantage
      )?.find((s) => s.name === skill.name);
      const skillModifierText = getSkillModifierText(lang, skillModifier);
      const hasDisadvantageOnEquipment = hasEquipmentDisadvantage(
        character,
        characterSheet,
        skill,
        item,
      );
      return (
        <>
          <SkillModifierRow
            hasAdvantage={advantage}
            label={skillModifierText}
            source={getEquipmentName(item, lang, equipmentNames) ?? item.name}
            sourceClassName={getRarityClassName(item.rarity)}
            displaySource
            bonus={bonus}
          />
          {hasDisadvantageOnEquipment ? (
            <SkillModifierRow
              hasAdvantage={advantage}
              label={equipmentDisadvantage}
              source={getEquipmentName(item, lang, equipmentNames) ?? item.name}
              sourceClassName={getRarityClassName(item.rarity)}
              displaySource
              bonus={bonus}
            />
          ) : null}
        </>
      );
    })
  );
}
