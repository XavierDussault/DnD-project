import { CLASSES } from "~dtos/constants/classes/character-class";
import { SUBCLASSES } from "~dtos/constants/subClasses/subclasses";
import { ClassName } from "~dtos/enums/class-name";
import { SubClassName } from "~dtos/enums/subclass-name";

export function findReferenceClass(className: ClassName, edition: number) {
  return CLASSES.find(
    (characterClass) =>
      characterClass.type === className && characterClass.edition === edition,
  );
}

export function findReferenceSubClass(
  subclassName: SubClassName,
  edition = 2014,
) {
  return SUBCLASSES.find(
    (subclass) =>
      subclass.name === subclassName && subclass.edition === edition,
  );
}
