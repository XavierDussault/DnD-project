import { TextArea } from "@/components/Base/Form/TextArea";
import { useFormContext } from "@/hooks/useFormContext";
import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import CharacterFormProvider from "@/pages/dashboard/FormProviders/CharacterFormProvider";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { toastSuccess } from "@/utils/notification";
import { Character, CharacterUpdatable } from "~dtos/dto/character-dto";
import useCharacterBackground from "../../hooks/useCharacterBackground";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import SummarySubSection from "../summary/SummarySubSection";

interface Props {
  readonly character: Character;
  readonly title: string;
  readonly text: CharacterBackgroundText;
}

interface AppearanceFormProps {
  readonly character: Character;
  readonly text: CharacterBackgroundText;
}

function AppearanceForm({ character, text }: AppearanceFormProps) {
  const { updateAppearance } = useCharacterBackground(character.id);
  const { getValues } = useFormContext<CharacterUpdatable>();

  const handleUpdateAppearance = () => {
    updateAppearance(
      {
        appearance: getValues().appearance?.trim(),
      },
      { onSuccess: () => toastSuccess(text.appearanceUpdated) },
    );
  };

  return (
    <div className="mt-2.5">
      <TextArea
        rows={1}
        placeholder={text.textAreaPlaceHolder}
        name={"appearance"}
        onBlur={handleUpdateAppearance}
      />
    </div>
  );
}

export default function CharacterAppearanceSection({
  character,
  title,
  text,
}: Props) {
  const appearance = character.appearance;

  const openAppearanceSlideover = useSlideoverManager(
    {
      title,
      content: (
        <CharacterFormProvider character={character}>
          <AppearanceForm character={character} text={text} />
        </CharacterFormProvider>
      ),
      deps: [text],
    },
    "appearance",
  );

  return (
    <SummarySubSection sectionTitle={title}>
      <div>
        <div
          className={`cursor-pointer whitespace-pre-wrap text-xs ${
            appearance ? "text-black" : "text-[#75838b]"
          }`}
          onClick={openAppearanceSlideover}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => handleKeyboardEvent(e, openAppearanceSlideover)}
        >
          {appearance || text.addAppearance}
        </div>
      </div>
    </SummarySubSection>
  );
}
