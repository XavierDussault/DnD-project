import Spell from "~dtos/constants/spells/spell";
import Paragraph from "../../../../Paragraph";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";

interface Props {
  readonly spell: Spell;
  readonly lang: string;
  readonly text: SpellCardText["description"];
}

export default function SpellDescription({ spell, lang, text }: Props) {
  const description = lang === "en" ? spell.descriptionEn : spell.descriptionFr;

  return (
    <div className="relative top-[-10px] mx-0.5 block border-x-2 border-x-[#ece9e9] bg-white px-[15px] py-5 text-sm leading-[1.7] after:absolute after:inset-x-[-2px] after:bottom-[-8px] after:h-[28px] after:bg-paper-bottom after:bg-[length:100%_28px] after:bg-no-repeat after:content-[''] ">
      <div>
        <div className="italic">
          {spell.edition === 2014 && <span>{text.legacy} • </span>}

          <span>{text.level(spell.level)}</span>
          <span>{` ${text.magicSchools[spell.school.name]}`}</span>
        </div>
        <div className="mt-2.5 border-t border-t-[#eaeaea] pt-2.5">
          <div className="mx-0 mb-1.5 mt-0 flex">
            <p className="m-0 mr-1 text-sm font-bold text-[#12181c] opacity-90">
              {text.labels.castingTime}:
            </p>
            <p className="m-0 text-sm text-[#12181c] opacity-90">
              {text.values.castingTime(spell.castingTime)}
            </p>
          </div>
          <div className="my-1.5 flex">
            <p className="m-0 mr-1 text-sm font-bold text-[#12181c] opacity-90">
              {text.labels.rangeAndArea}:
            </p>
            <p className="m-0 text-sm text-[#12181c] opacity-90">
              <span className="text-[#12181c]">
                <span>{text.values.range(spell.range)}</span>
              </span>
              {spell.area && (
                <span className="text-[#12181c]">
                  <span>{`/${spell.area.distance}${text.values.feet}`}</span>
                  <span className="inline-flex align-top">
                    <img
                      src={spell.area.type.imageUrl}
                      alt={spell.area.type.name}
                    />
                  </span>
                </span>
              )}
            </p>
          </div>
          <div className="my-1.5 flex">
            <p className="m-0 mr-1 text-sm font-bold text-[#12181c] opacity-90">
              {text.labels.components}:
            </p>
            <p className="m-0 text-sm text-[#12181c] opacity-90">
              <span>
                {spell.components.values.map((component, index) => (
                  <span key={component} className="cursor-default">
                    {component.charAt(0).toLocaleUpperCase()}
                    {index < spell.components.values.length - 1 && ", "}
                  </span>
                ))}
              </span>
              {spell.components.material && (
                <span className="ml-1.5 text-xs text-[#75838b]">
                  (
                  {lang === "en"
                    ? spell.components.material.en
                    : spell.components.material.fr}
                  )
                </span>
              )}
            </p>
          </div>
          <div className="my-1.5 flex">
            <p className="m-0 mr-1 text-sm font-bold text-[#12181c] opacity-90">
              {text.labels.duration}:
            </p>
            <p className="m-0 text-sm text-[#12181c] opacity-90">
              {text.values.duration(spell.duration, spell.concentration)}
            </p>
          </div>
          <div className="my-1.5 flex">
            <p className="m-0 mr-1 text-sm font-bold text-[#12181c] opacity-90">
              {text.labels.source}:
            </p>
            <p className="m-0 text-sm text-[#12181c] opacity-90">
              <p className="m-0 inline-block">
                <span className="inline-block italic">
                  {text.values.source(spell.source, spell.edition)}
                </span>
              </p>
              <div className="inline-block text-base" />
            </p>
          </div>
        </div>

        <div className="mt-2.5 border-t border-t-[#eaeaea] pt-2.5">
          {description?.paragraphs.map((paragraph, index) => {
            const key = `spell-paragraph-${lang}${index}`;
            return <Paragraph key={key} paragraph={paragraph} />;
          })}
        </div>
      </div>
    </div>
  );
}
