import { useLocation } from "react-router-dom";
import Loading from "@/components/Loading";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import ClassSelection from "./ClassSelection";
import FeatureSelection from "./FeatureSelection";

function Main() {
  const { pathname } = useLocation();
  const splittedPath = pathname.split("/");

  const characterId = splittedPath[splittedPath.length - 2];
  const { character, isPending, error } = useCharacter(characterId);

  if (isPending) {
    return <Loading />;
  }

  if (error) {
    throw error;
  }

  return character?.classes && character?.classes?.length > 0 ? (
    <FeatureSelection characterId={characterId} />
  ) : (
    <ClassSelection characterId={characterId}></ClassSelection>
  );
}
export default Main;
