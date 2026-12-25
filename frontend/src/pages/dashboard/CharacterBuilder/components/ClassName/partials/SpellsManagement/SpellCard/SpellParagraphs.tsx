import Skeleton from "@/components/Skeleton";
import useSpellDescription from "@/pages/dashboard/Characters/hooks/useSpellDescription";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import Paragraph from "../../../../Paragraph";

interface Props {
  readonly spellName: SpellName;
  readonly lang: string;
}

export default function SpellParagraphs({ spellName, lang }: Props) {
  const { description, isPending } = useSpellDescription(spellName, lang);

  if (isPending) {
    return <Skeleton />;
  }

  return (
    <>
      {description?.paragraphs.map((paragraph, index) => (
        <Paragraph
          key={`spell-paragraph-${lang}${index}`}
          paragraph={paragraph}
        />
      ))}
    </>
  );
}
