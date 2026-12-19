interface Props {
  readonly sectionTitle: string;
  readonly titleChildren?: React.ReactNode;
  readonly children: React.ReactNode;
}

export default function SummarySubSection({
  sectionTitle,
  titleChildren,
  children,
}: Props) {
  return (
    <div>
      <div className="mb-2.5 flex items-center border-b border-[#eaeaea] pb-0">
        <div className="min-w-0 flex-1 font-roboto font-bold uppercase text-theme-1">
          {sectionTitle}
        </div>
        {titleChildren}
      </div>
      {children}
    </div>
  );
}
