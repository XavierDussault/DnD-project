interface Props {
  readonly characterName: string;
  readonly title: string;
}

function BuilderMenuHeader({ characterName, title }: Props) {
  return (
    <div className="ml-2 mr-auto hidden xl:left-[-250px] xl:z-[9] xl:flex xl:max-w-[215px] xl:flex-col xl:justify-center xl:text-white">
      <h1 className="inset-0 font-roboto-condensed text-2xl font-normal leading-none text-white">
        {title}
      </h1>
      <div className="xl:flex">
        {/* TODO add picture */}
        <div className="xl:flex-1 xl:overflow-hidden xl:text-ellipsis xl:leading-normal xl:text-[#CCCCCC]">
          {characterName}
        </div>
      </div>
    </div>
  );
}

export default BuilderMenuHeader;
