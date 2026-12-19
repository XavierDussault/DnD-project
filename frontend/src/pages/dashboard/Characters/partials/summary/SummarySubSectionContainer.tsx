export default function SummarySubSectionContainer({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col gap-4 overflow-y-auto px-1"> {children} </div>
  );
}
