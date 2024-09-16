import { Trans, useTranslation } from "react-i18next";
import ExplanationSectionText from "@/locales/interfaces/ExplanationSectionText";
import { useLocation } from "react-router-dom";

function HelpPage() {
  const { pathname } = useLocation();
  const splittedPath = pathname.split("/");

  const page = splittedPath[splittedPath.length - 1];
  const { t } = useTranslation("characterBuilder", {
    keyPrefix: page?.replace("-help", ""),
  });
  const PAGE_TEXT: ExplanationSectionText[] = t("explanations", {
    returnObjects: true,
  });
  return (
    <>
      {PAGE_TEXT.map((section) => (
        <div key={`help-header-${section.title}`}>
          <div className="my-3.5 text-2xl leading-4 first:mt-0 md:text-left">
            {section.title}
          </div>
          {section.paragraphs.map((paragraph) => (
            <>
              {paragraph.title && (
                <strong className="text-lg">{paragraph.title}</strong>
              )}
              <Trans>
                <p
                  key={`help-paragraph-${paragraph.content[0]?.charAt(0)}`}
                  className="mx-0 mb-3.5 font-roboto font-normal"
                >
                  {paragraph.content}
                </p>
              </Trans>
            </>
          ))}
        </div>
      ))}
    </>
  );
}
export default HelpPage;
