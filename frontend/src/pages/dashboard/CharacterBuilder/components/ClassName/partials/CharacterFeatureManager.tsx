import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import BuilderClassNameText from "@/locales/interfaces/CharacterBuilder/ClassName/BuilderClassNameText";
import useCharacterClass from "@/pages/dashboard/Characters/hooks/useCharacterClass";
import useCharacterClasses from "@/pages/dashboard/Characters/hooks/useCharacterClasses";
import { useTranslation } from "react-i18next";
import { Character } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { UpdateClassLevelRequest } from "~dtos/requests/character/update-class-level-request";
import ClassFeatureSelectionTabGroup from "../ClassFeatureSelectionTabGroup";
import ClassManageHeader from "../ClassManageHeader";
import ClassTableComponent from "../ClassTableComponent";
import { CharacterClassProvider } from "./context/CharacterClassContext";

interface Props {
  readonly character: Character;
  readonly handleRemoveClass: (className: ClassName) => void;
}
export default function CharacterFeatureManager({
  character,
  handleRemoveClass,
}: Props) {
  const { updateClassLevel } = useCharacterClass(character.id);

  const classesInfos = useCharacterClasses(character);

  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });

  const CLASSNAMES = t("classNames", {
    returnObjects: true,
  }) as CharacterClassText;

  const tabsText = t("tabs", {
    returnObjects: true,
  }) as BuilderClassNameText["tabs"];

  return classesInfos.map(
    ({ classLevel, subClass, characterClass, hasSpellCasting }, index) => {
      return (
        <div
          key={classLevel.name}
          className="relative my-5 border-b border-b-[#f1f1f1] pb-1"
        >
          <ClassManageHeader
            classNames={CLASSNAMES}
            character={character}
            characterClass={characterClass}
            levelLabel={t("level")}
            index={index}
            onApplyUpdate={(request: UpdateClassLevelRequest) => {
              updateClassLevel(request);
            }}
            onRemoveClass={() => handleRemoveClass(classLevel.name)}
          />
          {(characterClass?.table || subClass?.table) && (
            <div className="flex  flex-col gap-2">
              {characterClass?.table && (
                <ClassTableComponent
                  classTable={characterClass?.table}
                  lang={i18n.language}
                />
              )}
              {subClass?.table && (
                <ClassTableComponent
                  classTable={subClass?.table}
                  lang={i18n.language}
                />
              )}
            </div>
          )}

          <CharacterClassProvider character={character} classLevel={classLevel}>
            <ClassFeatureSelectionTabGroup
              tabsText={tabsText}
              hasSpellCasting={hasSpellCasting}
            />
          </CharacterClassProvider>
        </div>
      );
    },
  );
}
