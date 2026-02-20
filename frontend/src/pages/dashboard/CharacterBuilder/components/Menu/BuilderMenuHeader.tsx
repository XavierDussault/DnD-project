interface Props {
  readonly characterName: string;
  readonly title: string;
}

function BuilderMenuHeader({ characterName, title }: Props) {
  return (
    <div className="xl:-left-62.5 xl:z-9 xl:max-w-53.75 ml-2 mr-auto hidden xl:flex xl:flex-col xl:justify-center xl:text-white">
      <h1 className="inset-0 font-roboto-condensed text-2xl font-normal leading-none text-white">
        {title}
      </h1>
      <div className="flex">
        {/* TODO add picture */}
        <div className="flex-1 overflow-hidden text-ellipsis leading-none text-[#CCCCCC]">
          {characterName}
        </div>
      </div>
    </div>
  );
}

export default BuilderMenuHeader;
