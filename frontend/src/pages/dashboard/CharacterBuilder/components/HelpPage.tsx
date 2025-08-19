import { useTranslation } from "react-i18next";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import AbilityScoresTable from "./AbilityScores/AbilityScoresTable";
import Paragraph from "./Paragraph";
import useRouteData from "../../Characters/hooks/useRouteData";

function HelpPage() {
  const { page } = useRouteData();

  const { t } = useTranslation("characterBuilder", {
    keyPrefix: page?.replace("-help", ""),
  });
  const HELP_TEXT: ExplanationSectionText[] = t("explanations", {
    returnObjects: true,
  });

  const ABITILTY_TABLE_TEXT: BuilderAbilityScoresText["pointsTable"] = t(
    "pointsTable",
    {
      returnObjects: true,
    },
  );
  return (
    <>
      {HELP_TEXT.map((section) => (
        <div key={`help-header-${section.title}`}>
          <div className="my-3.5 text-2xl leading-4 first:mt-0 md:text-left">
            {section.title}
          </div>
          {section.paragraphs.map((paragraph) => (
            <Paragraph
              key={`help-paragraph-${paragraph.content[0]?.charAt(0)}`}
              paragraph={paragraph}
            />
          ))}
        </div>
      ))}
      {page?.includes("abilityScores") && (
        <AbilityScoresTable tableText={ABITILTY_TABLE_TEXT} />
      )}
    </>
  );
}
export default HelpPage;
