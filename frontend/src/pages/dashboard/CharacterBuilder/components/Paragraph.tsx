import { Trans } from "react-i18next";
import parse from "html-react-parser";

interface Props {
  readonly paragraph: { title?: string; content: string[] };
}

function Paragraph({ paragraph }: Props) {
  return (
    <>
      {paragraph?.title && (
        <strong className="text-lg">{paragraph.title}</strong>
      )}
      {paragraph.content.map((block) => (
        <Trans key={block.charAt(0) + block.charAt(1) + block.charAt(2)}>
          <p className="mx-0 mb-3.5 list-disc font-roboto font-normal">
            {parse(block)}
          </p>
        </Trans>
      ))}
    </>
  );
}
export default Paragraph;
