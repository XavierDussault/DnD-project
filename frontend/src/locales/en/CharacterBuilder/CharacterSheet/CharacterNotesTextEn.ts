import CharacterNotesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterNotesText";
import { NoteDescriptionTextEn } from "../Background/NoteDescriptionTextEn";
import { NoteTextEn } from "../Background/NoteTextEn";

export const CharacterNotesTextEn: CharacterNotesText = {
  all: "All",
  notes: "Notes",
  add: "+ Add",
  noteSections: NoteTextEn,
  explanation: NoteDescriptionTextEn,
  textAreaPlaceHolder: (value: string) =>
    `Add ${value.toLocaleLowerCase("en")} here...`,
  notesUpdated: "Notes updated",
};
