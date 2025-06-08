import i18next from "i18next";
import { ALL_FIGHTING_STYLES } from "~dtos/constants/fighting-style";
import { FightingStyleName } from "~dtos/enums/fighting-style-name";

export function translateOptionText(
  type: string,
  option: string,
  section: string,
) {
  if (type === "fightingStyle") {
    const matchingStyle = ALL_FIGHTING_STYLES.find(
      (style) => style.name === (option as FightingStyleName),
    );
    if (matchingStyle) {
      return i18next.language === "en"
        ? matchingStyle.descriptionEn.title
        : matchingStyle.descriptionFr.title;
    }
  }

  const text: Record<string, string> = i18next.t(
    `characterBuilder:${section}.${type}`,
    {
      returnObjects: true,
    },
  );

  return text[option] ?? option;
}
