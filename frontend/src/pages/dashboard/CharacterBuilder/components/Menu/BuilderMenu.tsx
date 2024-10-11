import BuilderMenuHeader from "./BuilderMenuHeader";
import BuilderMenuNav from "./BuilderMenuNav";

interface Props {
  readonly page?: string;
  readonly characterName?: string;
  readonly navTitle: string;
}

function BuilderMenu({ page = "", characterName = "", navTitle }: Props) {
  return (
    <div className="flex w-full items-center justify-between">
      <BuilderMenuHeader characterName={characterName} title={navTitle} />
      <BuilderMenuNav page={page} />
    </div>
  );
}

export default BuilderMenu;
