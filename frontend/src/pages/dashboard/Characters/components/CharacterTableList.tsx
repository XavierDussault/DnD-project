import { useTranslation } from "react-i18next";
import CharacterAttributesText from "@/locales/interfaces/Character/CharacterAttributesText";
import { Account } from "~dtos/dto/account-dto";
import Table from "@/components/Base/Table";
import { Character } from "~dtos/dto/character-dto";
import EmptyDataComponent from "@/components/EmptyDataComponent";
import { CharacterTableRow } from "./CharacterTableRow";
import { useNavigate } from "react-router-dom";

interface Props {
  readonly characters?: Character[];
  accounts?: Account[];
  text: CharacterAttributesText;
}

function CharacterTableList({ characters = [], text }: Readonly<Props>) {
  const { t } = useTranslation("characters");
  const navigate = useNavigate();

  function handleEditCharacterClick(characterId: string) {
    navigate(`builder/${characterId}/settings-manage`, {
      relative: "route",
    });
  }

  return (
    <div className="box box--stacked flex flex-col">
      <div className="overflow-auto sm:overflow-visible">
        {characters && characters.length > 0 ? (
          <Table className="mt-4 border-b border-slate-200/60">
            <Table.Thead>
              <Table.Tr>
                <Table.Td className="border-t border-slate-200/60 bg-slate-50 py-4 font-medium text-slate-500">
                  {text.name}
                </Table.Td>
                <Table.Td className="border-t border-slate-200/60 bg-slate-50 py-4 font-medium text-slate-500">
                  {text.level}
                </Table.Td>
                <Table.Td className="w-52 border-t border-slate-200/60 bg-slate-50 py-4 font-medium text-slate-500">
                  {text.species}
                </Table.Td>
                <Table.Td className="w-52 border-t border-slate-200/60 bg-slate-50 py-4 font-medium text-slate-500">
                  {text.classes}
                </Table.Td>
                <Table.Td className="w-20 border-t border-slate-200/60 bg-slate-50 py-4 text-center font-medium text-slate-500">
                  {text.actions}
                </Table.Td>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {characters.map((character) => (
                <CharacterTableRow
                  key={character.id}
                  character={character}
                  handleCharacterClick={() => {}}
                  handleEditCharacterClick={() =>
                    handleEditCharacterClick(character.id)
                  }
                />
              ))}
            </Table.Tbody>
          </Table>
        ) : (
          <EmptyDataComponent
            title={t("emptyCharacters")}
            description={t("emptyCharactersDetail")}
          />
        )}
      </div>
    </div>
  );
}

export default CharacterTableList;
