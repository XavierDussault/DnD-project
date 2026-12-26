import Lucide from "@/components/Base/Lucide";
import CharacterFeaturesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterFeaturesText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { FeatName } from "~dtos/enums/feat-name";
import { Feat } from "~dtos/types/feats.type";
import { BackendFeatureOwner } from "~dtos/utils/actionsUtils";
import FeatBody from "./FeatBody";

interface Props {
  readonly character: Character;
  readonly feat: Feat;
  readonly creationFeats: ReadonlyMap<
    FeatName,
    Extract<BackendFeatureOwner, { kind: "classFeat" | "speciesFeat" }>
  >;
  readonly canAddFeat?: boolean;
  readonly text: CharacterFeaturesText["manageFeats"];
  readonly lang: string;
}

export default function ChoosableFeat({
  character,
  feat,
  creationFeats,
  canAddFeat = true,
  text,
  lang,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const { updateFeat, isPending } = useCharacter(character.id);

  const prerequisite = feat.prerequesite?.[lang === "en" ? "en" : "fr"];
  const creationFeatOwner = creationFeats.get(feat.name);
  const isCreationFeat = creationFeatOwner !== undefined;
  const isAddedFeat = character.additionalFeats.includes(feat.name);
  const descriptions = lang === "en" ? feat.descriptionEn : feat.descriptionFr;

  let creationSource: string | undefined;
  if (creationFeatOwner?.kind === "classFeat") {
    creationSource = text.classNames[creationFeatOwner.characterClassName];
  } else if (creationFeatOwner?.kind === "speciesFeat") {
    creationSource = creationFeatOwner.characterSpecies
      ? text.speciesNames[creationFeatOwner.characterSpecies]
      : text.species;
  }
  return (
    <div>
      <div
        className="flex cursor-pointer items-center gap-2 bg-transparent p-0"
        onClick={() => setIsOpen(!isOpen)}
        role="switch"
        aria-checked={isOpen}
        tabIndex={0}
        onKeyDown={(e) => handleKeyboardEvent(e, () => setIsOpen(!isOpen))}
      >
        <div className="flex min-w-0 flex-1 items-center">
          <div className="min-w-0 flex-1">
            <div>
              <div>
                <span>{text.featNames[feat.name]}</span>
              </div>
              <span className="text-[11px] text-[#75838b]">
                <p className="m-0 inline-block">
                  <span className="inline-block italic">{feat.source}</span>
                </p>
              </span>
            </div>
          </div>
          {canAddFeat && (
            <div className="ml-1.25">
              {isCreationFeat ? (
                <span className="min-h-5.5 flex min-w-10 flex-col items-center justify-center font-roboto-condensed leading-none">
                  <span className="text-[10px] text-[#75838b]">
                    {text.from}
                  </span>
                  <span className="text-[10px]">{creationSource}</span>
                </span>
              ) : (
                <button
                  type="button"
                  className="gap-1.25 py-1.25 duration-50 inline-flex items-center rounded-sm border border-theme-1 bg-white px-2.5 text-[8px] uppercase leading-none tracking-normal text-theme-1 transition-all hover:bg-white hover:text-theme-1 hover:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none"
                  disabled={isPending}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    updateFeat({
                      featName: feat.name,
                      action: isAddedFeat ? "remove" : "add",
                    });
                  }}
                >
                  <span>{isAddedFeat ? text.remove : text.add}</span>
                </button>
              )}
            </div>
          )}
        </div>
        <Lucide
          icon="ChevronDown"
          strokeWidth={2}
          size={16}
          className={`m-0 cursor-pointer text-[#374045] transition-all duration-300 ${
            isOpen ? "" : "rotate-180"
          }`}
        />
      </div>
      <FeatBody
        isOpen={isOpen}
        prerequisite={prerequisite}
        descriptions={descriptions}
        prerequisiteText={text.prerequisites}
        lang={lang}
      />
    </div>
  );
}
