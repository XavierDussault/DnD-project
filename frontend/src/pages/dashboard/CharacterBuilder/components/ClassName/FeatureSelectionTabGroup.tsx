import Tab from "@/components/Base/Headless/Tab";
import BuilderClassNameText from "@/locales/interfaces/CharacterBuilder/ClassName/BuilderClassNameText";
import { useState } from "react";
import ClassFeatureTabBody from "./partials/ClassFeature/ClassFeatureTabBody";
import SpellManagementTabBody from "./partials/SpellsManagement/SpellManagementTabBody";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import { CharacterClassProvider } from "./partials/context/CharacterClassContext";
import { CharacterSpellProvider } from "./partials/context/CharacterSpellContext";

interface Props {
  readonly tabsText: BuilderClassNameText["tabs"];
  readonly character: Character;
  readonly classLevel: ClassLevel;
  readonly hasSpellCasting: boolean;
}

export default function FeatureSelectionTabGroup({
  tabsText,
  character,
  classLevel,
  hasSpellCasting,
}: Props) {
  const [selectedIndex, setSelectedIndex] = useState<number | undefined>(0);

  return (
    <div className=" mb-[15px]">
      <Tab.Group selectedIndex={selectedIndex}>
        <div className="flex flex-col px-4">
          <div className="mb-4 items-center gap-3.5 px-3 py-2">
            <div>
              <Tab.List variant="link-tabs">
                <Tab className="flex-none">
                  <Tab.Button
                    className={`py-2 ${
                      selectedIndex !== 0 ? "border-none" : ""
                    }`}
                    as="button"
                    onClick={() =>
                      setSelectedIndex((prev) => {
                        return prev === 0 ? undefined : 0;
                      })
                    }
                  >
                    {tabsText.classFeatures}
                  </Tab.Button>
                </Tab>
                {hasSpellCasting && (
                  <Tab className="flex-none">
                    <Tab.Button
                      className={`py-2 ${
                        selectedIndex !== 1 ? "border-none" : ""
                      }`}
                      as="button"
                      onClick={() =>
                        setSelectedIndex((prev) => (prev === 1 ? undefined : 1))
                      }
                    >
                      {tabsText.spells}
                    </Tab.Button>
                  </Tab>
                )}
              </Tab.List>
            </div>
          </div>
          <Tab.Panels>
            {selectedIndex !== undefined && (
              <CharacterClassProvider
                character={character}
                classLevel={classLevel}
              >
                <Tab.Panel className="leading-relaxed">
                  <ClassFeatureTabBody />
                </Tab.Panel>
                <Tab.Panel className="leading-relaxed">
                  <CharacterSpellProvider>
                    <SpellManagementTabBody />
                  </CharacterSpellProvider>
                </Tab.Panel>
              </CharacterClassProvider>
            )}
          </Tab.Panels>
        </div>
      </Tab.Group>
    </div>
  );
}
