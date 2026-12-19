import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import { translateOptionText } from "@/pages/dashboard/CharacterBuilder/builder.utils";
import { Skill } from "~dtos/constants/skills";
import { Character } from "~dtos/dto/character-dto";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";
import { Background } from "~dtos/types/background.type";
import { Tool } from "~dtos/types/tool.type";

interface Props {
  readonly character: Character;
  readonly background: Background;
  readonly text: CharacterBackgroundText["backgroundSection"];
}
export default function BackgroundChosenProficiencies({
  character,
  background,
  text,
}: Props) {
  const proficiencies = [
    ...(background.skills?.proficiencie ?? []).map(
      (skill) => text.skills[(skill as Skill).name],
    ),
    ...(background.tools?.proficiencie ?? []).map(
      (tool) => text.tools[(tool as Tool).name as ToolName],
    ),
  ];

  const optionGroups = [
    background.skills?.options,
    background.tools?.options,
    background.languages,
  ].filter((optionGroup) => optionGroup !== undefined);

  optionGroups.forEach((optionGroup) => {
    Array.from({ length: optionGroup.upgrades.times }).forEach((_, index) => {
      const choiceId = `${optionGroup.section}.${optionGroup.type}.${index}`;
      const selectedChoice = character.choices.background.find(
        (choice) => choice.id === choiceId,
      );

      if (!selectedChoice?.value) {
        proficiencies.push(text.noChoiceMade);
        return;
      }

      proficiencies.push(
        translateOptionText(
          optionGroup.type,
          selectedChoice.value,
          "background",
        ),
      );
    });
  });

  return (
    <div className="mb-2.5 border-b border-[color-mix(in_srgb,#C53131,transparent_60%)] pb-2.5">
      <div className="my-1.25 pt-1.25 ml-1 border-l border-[color-mix(in_srgb,#C53131,transparent_60%)] pl-2">
        <div>
          {proficiencies.map((proficiency, index) => (
            <div key={`${proficiency}-${index}`}>{proficiency}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
