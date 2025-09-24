import { Character } from "~dtos/dto/character-dto";
import BuilderMenuHeader from "./BuilderMenuHeader";
import BuilderMenuNav from "./BuilderMenuNav";

interface Props {
  readonly page?: string;
  readonly character?: Character;
  readonly navTitle: string;
  readonly navButtonText: { previous: string; next: string };
}

function BuilderMenu({
  page = undefined,
  character = undefined,
  navTitle,
  navButtonText,
}: Props) {
  return (
    <div className="flex w-full items-center justify-between">
      <BuilderMenuHeader
        characterName={character?.name ?? ""}
        title={navTitle}
      />
      <BuilderMenuNav
        page={page}
        character={character}
        navButtonText={navButtonText}
      />
    </div>
  );
}

export default BuilderMenu;
