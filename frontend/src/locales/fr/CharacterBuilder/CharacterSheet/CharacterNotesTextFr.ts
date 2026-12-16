import CharacterNotesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterNotesText";
import { NoteDescriptionTextFr } from "../Background/NoteDescriptionTextFr";
import { NoteTextFr } from "../Background/NoteTextFr";

export const CharacterNotesTextFr: CharacterNotesText = {
  all: "Tout",
  notes: "Notes",
  add: "+ Ajouter",
  noteSections: NoteTextFr,
  explanation: NoteDescriptionTextFr,
  textAreaPlaceHolder: (value: string) => `${value} ici...`,
  notesUpdated: "Notes mises à jour",
};
