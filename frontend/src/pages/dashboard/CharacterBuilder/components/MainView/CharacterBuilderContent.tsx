import { Outlet } from "react-router-dom";
import { Character } from "~dtos/dto/character-dto";
import CharacterNameField from "./CharacterNameField";

export default function CharacterBuilderContent({
  character,
  onUpdateName,
  characterNameLabel,
}: Readonly<{
  character?: Character;
  onUpdateName: (value: string) => void;
  characterNameLabel: string;
}>) {
  return (
    <>
      <div className="mb-5 border-b border-b-black pb-5">
        <div className="flex items-center gap-2 md:w-3/5">
          <div />
          <div className="relative flex flex-1">
            <div className="m-0 w-full">
              <CharacterNameField
                characterName={character?.name}
                onUpdateName={onUpdateName}
                label={characterNameLabel}
              />
            </div>
          </div>
        </div>
      </div>
      <Outlet />
    </>
  );
}
