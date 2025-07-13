import Loading from "@/components/Loading";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import ClassSelection from "./ClassSelection";
import ClassFeatureSelection from "./ClassFeatureSelection";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";

function Main() {
  const { characterId } = useRouteData();
  const { character, isPending, error } = useCharacter(characterId);

  if (isPending) {
    return <Loading />;
  }

  if (error) {
    throw error;
  }

  return character?.classes && character?.classes?.length > 0 ? (
    <ClassFeatureSelection characterId={characterId} />
  ) : (
    <ClassSelection characterId={characterId}></ClassSelection>
  );
}
export default Main;
