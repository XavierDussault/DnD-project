import Tab from "@/components/Base/Headless/Tab";
import { useState } from "react";
import SpecieFeatureTabBody from "./partials/SpecieFeature/SpecieFeatureTabBody";
import BuilderSpeciesText from "@/locales/interfaces/CharacterBuilder/Species/BuilderSpeciesText";

interface Props {
  readonly tabsText: BuilderSpeciesText["tabs"];
}

export default function FeatureSelectionTabGroup({ tabsText }: Props) {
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
                    {tabsText.speciesTraits}
                  </Tab.Button>
                </Tab>
              </Tab.List>
            </div>
          </div>
          <Tab.Panels>
            {selectedIndex !== undefined && (
              <>
                <Tab.Panel className="leading-relaxed">
                  <SpecieFeatureTabBody />
                </Tab.Panel>
              </>
            )}
          </Tab.Panels>
        </div>
      </Tab.Group>
    </div>
  );
}
