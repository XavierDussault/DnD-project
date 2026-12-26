import Lucide from "@/components/Base/Lucide";
import CharacterFeaturesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterFeaturesText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { FeatName } from "~dtos/enums/feat-name";
import { BackendFeatureOwner } from "~dtos/utils/actionsUtils";
import FeatGroup from "../../../utils/feat-group";
import ChoosableFeat from "./ChoosableFeat";

interface Props {
  readonly character: Character;
  readonly group: FeatGroup;
  readonly creationFeats: ReadonlyMap<
    FeatName,
    Extract<BackendFeatureOwner, { kind: "classFeat" | "speciesFeat" }>
  >;
  readonly canAddFeat?: boolean;
  readonly text: CharacterFeaturesText["manageFeats"];
  readonly lang: string;
}

export default function FeatGroupList({
  character,
  group,
  creationFeats,
  canAddFeat = true,
  text,
  lang,
}: Props) {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <>
      <div
        className="flex cursor-pointer items-center gap-2 bg-transparent p-0"
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        role="switch"
        aria-checked={isOpen}
        tabIndex={0}
        onKeyDown={(e) => handleKeyboardEvent(e, () => setIsOpen(!isOpen))}
      >
        <h2 className="m-0">{group.source}</h2>
        <Lucide
          icon="ChevronDown"
          strokeWidth={2}
          size={16}
          className={`m-0 cursor-pointer text-[#374045] transition-all duration-300 ${
            isOpen ? "" : "rotate-180"
          }`}
        />
      </div>
      <div className="my-2.5">
        <div>
          {isOpen &&
            group.feats.map((feat) => (
              <ChoosableFeat
                key={feat.name}
                character={character}
                creationFeats={creationFeats}
                canAddFeat={canAddFeat}
                feat={feat}
                text={text}
                lang={lang}
              />
            ))}
        </div>
      </div>
    </>
  );
}
