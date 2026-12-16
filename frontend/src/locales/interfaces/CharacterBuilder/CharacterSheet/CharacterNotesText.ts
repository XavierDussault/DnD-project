import NoteText from "../Background/NoteText";

export default interface CharacterNotesText {
  all: string;
  notes: string;
  add: string;
  noteSections: NoteText;
  explanation: NoteText;
  textAreaPlaceHolder: (value: string) => string;
  notesUpdated: string;
}
