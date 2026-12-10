import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import {
  formatCurrency,
  translateOptionText,
} from "@/pages/dashboard/CharacterBuilder/builder.utils";
import CurrencySection from "@/pages/dashboard/CharacterBuilder/components/Equipment/CurrencySection";
import OptionSelect from "@/pages/dashboard/CharacterBuilder/components/OptionSelect";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import CharacterFormProvider from "@/pages/dashboard/FormProviders/CharacterFormProvider";
import { LIFESTYLES } from "~dtos/constants/lifestyle";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";

interface Props {
  readonly character: Character;
  readonly inventory: Inventory;
  readonly text: CharacterInventoryText;
  readonly lang: string;
}

export default function CurrencySlideoverContent({
  character,
  inventory,
  text,
  lang,
}: Props) {
  const { updateChoice } = useCharacter(character.id);

  const handleSelectChange = (updateChoiceRequest: UpdateChoiceRequest) => {
    updateChoice(updateChoiceRequest);
  };

  return (
    <>
      <div
        role="heading"
        aria-level={2}
        className="my-2 border-b border-[#eaeaea] py-1.5 font-roboto-condensed text-[13px] font-bold uppercase"
      >
        {text.myCoins}
      </div>
      <CharacterFormProvider character={character}>
        <>
          <CurrencySection
            inventory={inventory}
            sectionText={text.currency}
            mode={DisplayMode.COMPACT}
          />
          <div className="ct-currency-pane__editor ct-currency-pane__editor--lifestyleid ct-currency-pane__editor--select">
            <h2 className="ct-sidebar__subheading">Lifestyle Expenses</h2>
            <div>
              <OptionSelect
                id={"characteristics.lifestyle"}
                character={character}
                lang={lang}
                label={text.characteristics.lifestyle}
                onSelectionChange={handleSelectChange}
                text={text.select}
                optionGroup={{
                  section: "background",
                  type: "lifestyle",
                  isInfinite: false,
                  options: Object.values(LIFESTYLES).map((lifestyle) => ({
                    text: `${translateOptionText(
                      "lifestyle",
                      lifestyle.name,
                      "background",
                    )} ${formatCurrency(lifestyle.cost)}`,
                    value: lifestyle.name,
                  })),
                  upgrades: { times: 1 },
                }}
              />
            </div>
          </div>
        </>
      </CharacterFormProvider>
    </>
  );
}
