import { TextArea } from "@/components/Base/Form/TextArea";
import CharacterNotesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterNotesText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { toastSuccess } from "@/utils/notification";
import { useFormContext } from "react-hook-form";
import { CharacterNotes, CharacterUpdatable } from "~dtos/dto/character-dto";
import useCharacterBackground from "../../hooks/useCharacterBackground";
import { useSlideoverManager } from "../slideover/useSlideoverManager";

interface Props {
  readonly characterId: string;
  readonly noteSection: keyof CharacterNotes;
  readonly notes: CharacterNotes;
  readonly text: CharacterNotesText;
}

export default function CharacterNotesSection({
  characterId,
  noteSection,
  notes,
  text,
}: Props) {
  const note = notes[noteSection];

  const { updateNotes } = useCharacterBackground(characterId);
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
