import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import AbilityScoreSummary from "@/pages/dashboard/CharacterBuilder/components/AbilityScores/AbilityScoreSummary";
import CharacterFormProvider from "@/pages/dashboard/FormProviders/CharacterFormProvider";
import clsx from "clsx";
import { ComponentType, SVGProps } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";

export interface AbilitySlideoverProps {
  readonly character: Character;
  readonly icon: ComponentType<SVGProps<SVGSVGElement>>;
  readonly text: CharacterSheetText["abilities"];
}

interface Props extends AbilitySlideoverProps {
  readonly ability: Ability;
  readonly children: React.ReactNode;
}

export default function AbilitySlideoverContent({
  character,
  ability,
  icon,
  text,
  children,
}: Props) {
  return (
    <CharacterFormProvider character={character}>
      <AbilityScoreSummary
        ability={ability}
        character={character}
        icon={icon}
        text={text.abilityScoreSummary}
        abilities={text.abilityNames}
      />
      <div
        className={clsx([
          "prose-p:mb-3.75 prose prose-sm mt-2.5",
          "max-w-none border-t border-theme-1/60 text-[#12181c]",
          "pt-2.5 prose-headings:font-roboto-condensed prose-headings:text-sm prose-headings:text-[#12181c]",
          "prose-headings:font-bold prose-p:mx-0 prose-p:mt-0 prose-p:text-[#12181c]",
          "prose-ul:mx-3 prose-ul:list-disc prose-ul:pl-5 prose-ul:text-[#12181c] prose-ul:marker:text-[#12181c]",
        ])}
      >
        {children}
      </div>
    </CharacterFormProvider>
  );
}
