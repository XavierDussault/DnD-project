import clsx from "clsx";
import parse from "html-react-parser";
import { Trans } from "react-i18next";

interface Props {
  readonly paragraph: { title?: string; content: string[] };
  readonly titleClassName?: string;
  readonly contentClassName?: string;
}

const BLOCK_LEVEL_TAGS = [
  "<ul",
  "<ol",
  "<table",
  "<div",
  "<blockquote",
  "<h1",
  "<h2",
  "<h3",
  "<h4",
  "<h5",
  "<h6",
];

function containsBlockLevel(html: string): boolean {
  return BLOCK_LEVEL_TAGS.some((tag) => html.includes(tag));
}

export default function Paragraph({
  paragraph,
  titleClassName,
  contentClassName,
}: Props) {
  return (
    <>
      {paragraph?.title && (
        <strong className={clsx("text-lg", titleClassName)}>
          {paragraph.title}
        </strong>
      )}
      {paragraph.content.map((block) => {
        const Tag = containsBlockLevel(block) ? "div" : "p";
        return (
          <Trans key={`${block.length}${block.substring(0, 10)}`}>
            <Tag
              className={clsx(
                "mx-0 mb-3.5 list-disc font-roboto font-normal",
                contentClassName,
              )}
            >
              {parse(block)}
            </Tag>
          </Trans>
        );
      })}
    </>
  );
}
