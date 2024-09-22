import { CLASSES } from "~dtos/constants/classes/character-class";
import { Source } from "~dtos/enums/source";
import ClassList from "./ClassList";

function ClassSelectionPage() {
  const actualClasses = CLASSES.filter(
    (characterClass) => characterClass.edition === 2024
  );
  const legacyClasses = CLASSES.filter(
    (characterClass) => characterClass.edition === 2014
  );
  const otherSourcesClasses = CLASSES.filter(
    (characterClass) => characterClass.source !== Source.PLAYER_HANDBOOK
  );

  return (
    <>
      {actualClasses.length > 0 && (
        <ClassList classList={actualClasses} title="Core Rules"></ClassList>
      )}
      {legacyClasses.length > 0 && (
        <ClassList
          classList={legacyClasses}
          title="Legacy (includes 2014 rules)"
        ></ClassList>
      )}
      {otherSourcesClasses.length > 0 && (
        <ClassList
          classList={otherSourcesClasses}
          title="Critical Role"
        ></ClassList>
      )}
    </>
  );
}
export default ClassSelectionPage;
