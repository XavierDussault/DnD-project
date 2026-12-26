import { FormSwitch } from "@/components/Base/Form";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import parse from "html-react-parser";
import { useState } from "react";
import { Condition } from "~dtos/enums/conditions";
import ConditionIcon from "../ConditionIcon";
import CharacterConditionBody from "./CharacterConditionBody";
import CharacterConditionHeader from "./CharacterConditionHeader";

interface Props {
  readonly condition: Condition;
  readonly text: CharacterSheetText["conditions"];
  readonly updateCondition: (value: boolean) => void;
  readonly isActive: boolean;
}

export default function CharacterCondition({
  condition,
  text,
  updateCondition,
  isActive,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <CharacterConditionHeader
        icon={<ConditionIcon condition={condition} className="size-5" />}
        label={text.conditionNames[condition]}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        isActive={isActive}
      >
        <div>
          <FormSwitch className="flex flex-col items-start gap-1">
            <FormSwitch.Input
              name={`conditions.${condition}`}
              type="checkbox"
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => updateCondition(e.target.checked)}
            />
          </FormSwitch>
        </div>
      </CharacterConditionHeader>
      <CharacterConditionBody isOpen={isOpen}>
        <div>
          <p>{text.conditionDescription(text.conditionNames[condition])}</p>
          {parse(text[condition]?.conditionEffects)}
        </div>
      </CharacterConditionBody>
    </div>
  );
}
