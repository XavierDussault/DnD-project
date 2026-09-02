import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import AreaShapeIcon from "@/pages/dashboard/Characters/partials/AreaShapeIcon";
import DetailRow from "@/pages/dashboard/Characters/partials/summary/slideovers/featuresAndTraits/DetailRow";
import { ReactNode } from "react";
import Spell from "~dtos/types/spell.type";
import Paragraph from "../../../../Paragraph";

interface Props {
  readonly spell: Spell;
  readonly lang: string;
  readonly text: SpellCardText["description"];
  readonly extraInfo?: { dc?: number };
  readonly castingSection?: ReactNode;
}

export default function SpellDescription({
  spell,
  lang,
  text,
  extraInfo,
  castingSection,
}: Props) {
  const description = lang === "en" ? spell.descriptionEn : spell.descriptionFr;

  return (
    <div>
      <div className="italic">
        {spell.edition === 2014 && <span>{text.legacy} • </span>}
        <span>{text.level(spell.level)}</span>
        <span>{` ${text.magicSchools[spell.school.name]}`}</span>
      </div>

      {castingSection}

      <div className="mt-2.5 flex flex-col gap-1.5 border-t border-t-[#eaeaea] pt-2.5">
        <DetailRow label={text.labels.castingTime}>
          {text.values.castingTime(spell.castingTime)}
        </DetailRow>

        <DetailRow label={text.labels.rangeAndArea}>
          <span>{text.values.range(spell.range)}</span>
          {spell.area && (
            <span>
              {`/${spell.area.distance} ${text.values.feet}`}
              <span className="inline-flex size-4 align-top">
                <AreaShapeIcon shapeName={spell.area.type} />
              </span>
            </span>
          )}
        </DetailRow>

        <DetailRow label={text.labels.components}>
          {spell.components.values.map((component, index) => (
            <span key={component} className="cursor-default">
              {component.charAt(0).toLocaleUpperCase()}
              {index < spell.components.values.length - 1 && ", "}
            </span>
          ))}
          {spell.components.material && (
            <span className="ml-1.5 text-xs text-[#75838b]">
              (
              {lang === "en"
                ? spell.components.material.en
                : spell.components.material.fr}
              )
            </span>
          )}
        </DetailRow>

        <DetailRow label={text.labels.duration}>
          {text.values.duration(spell.duration, spell.concentration)}
        </DetailRow>

        {spell.save && (
          <DetailRow label={text.labels.attackAndSave}>
            <span className="uppercase">
              {text.values.attackAndSave[spell.save].slice(0, 3)}
              {extraInfo?.dc ? ` ${extraInfo.dc}` : ""}
            </span>
          </DetailRow>
        )}

        <DetailRow label={text.labels.source}>
          <span className="italic">
            {text.values.source(spell.source, spell.edition)}
          </span>
        </DetailRow>
      </div>

      <div className="mt-2.5 border-t border-t-[#eaeaea] pt-2.5">
        {description?.paragraphs.map((paragraph, index) => (
          <Paragraph
            key={`spell-paragraph-${lang}${index}`}
            paragraph={paragraph}
          />
        ))}
      </div>
    </div>
  );
}
