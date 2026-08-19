import Paragraph from "./Paragraph";

interface Props {
  readonly lang: string;
  readonly paragraphs: {
    title?: string;
    content: string[];
  }[];
  readonly keyPrefix: string;
}

export default function FeatureParagraphs({
  lang,
  paragraphs,
  keyPrefix,
}: Props) {
  return (
    <div>
      <div>
        {paragraphs.map((paragraph, index) => (
          <Paragraph
            key={`${keyPrefix}-${lang}-${index}`}
            paragraph={paragraph}
          />
        ))}
      </div>
    </div>
  );
}
