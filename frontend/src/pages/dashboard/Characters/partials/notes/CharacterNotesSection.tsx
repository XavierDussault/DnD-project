import { TextArea } from "@/components/Base/Form/TextArea";
import CharacterNotesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterNotesText";
import CharacterFormProvider from "@/pages/dashboard/FormProviders/CharacterFormProvider";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { toastSuccess } from "@/utils/notification";
import { useFormContext } from "react-hook-form";
import {
  Character,
  CharacterNotes,
  CharacterUpdatable,
} from "~dtos/dto/character-dto";
import useCharacterBackground from "../../hooks/useCharacterBackground";
import { useSlideoverManager } from "../slideover/useSlideoverManager";

interface Props {
  readonly character: Character;
  readonly noteSection: keyof CharacterNotes;
  readonly notes: CharacterNotes;
  readonly text: CharacterNotesText;
}

export default function CharacterNotesSection({
  character,
  noteSection,
  notes,
  text,
}: Props) {
  const note = notes[noteSection];

  const { updateNotes } = useCharacterBackground(character.id);
  const { getValues } = useFormContext<CharacterUpdatable>();

  const handleUpdateNotes = () => {
    updateNotes(
      {
        [noteSection]: getValues().notes?.[noteSection]?.trim(),
      },
      { onSuccess: () => toastSuccess(text.notesUpdated) },
    );
  };

  const openNotesSlideover = useSlideoverManager(
    {
      title: text.noteSections[noteSection],
      content: (
        <CharacterFormProvider character={character}>
          <div className="mt-2.5">
            <TextArea
              rows={1}
              placeholder={text.textAreaPlaceHolder(
                text.noteSections[noteSection],
              )}
              name={`notes.${noteSection}`}
              onBlur={handleUpdateNotes}
            />
            <div className="box-border">
              <div className="text-sm leading-4">
                <div className="mt-5">{text.explanation[noteSection]}</div>
              </div>
            </div>
          </div>
        </CharacterFormProvider>
      ),
      deps: [noteSection, text],
    },
    noteSection,
  );

  return (
    <div className="[&+&]:mt-7.5">
      <div className="mb-2.5 flex items-center border-b border-[#eaeaea]">
        <div className="min-w-0 flex-1 font-roboto-condensed font-bold uppercase text-theme-1">
          {text.noteSections[noteSection]}
        </div>
      </div>
      <div>
        <div
          className={`cursor-pointer whitespace-pre-wrap text-xs ${
            note ? "text-black" : "text-[#75838b]"
          }`}
          onClick={openNotesSlideover}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => handleKeyboardEvent(e, openNotesSlideover)}
        >
          {note || `${text.add} ${text.noteSections[noteSection]}`}
        </div>
      </div>
    </div>
  );
}
