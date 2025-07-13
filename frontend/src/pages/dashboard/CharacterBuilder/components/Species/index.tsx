import Loading from "@/components/Loading";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import SpeciesFeatureSelection from "./SpeciesFeatureSelection";
import SpeciesSelection from "./SpeciesSelection";

function Main() {
  const { characterId } = useRouteData();
  const { character, isPending, error } = useCharacter(characterId);

  if (isPending) {
    return <Loading />;
  }

  if (error) {
    throw error;
  }

  return character?.species ? (
    <SpeciesFeatureSelection characterId={characterId} />
  ) : (
    <SpeciesSelection characterId={characterId}></SpeciesSelection>
  );
}
export default Main;
