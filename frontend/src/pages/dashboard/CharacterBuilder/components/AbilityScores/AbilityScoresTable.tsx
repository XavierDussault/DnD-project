import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import Table from "@/components/Base/Table";

interface Props {
  readonly tableText: BuilderAbilityScoresText["pointsTable"];
}

function AbilityScoresTable({ tableText }: Props) {
  return (
    <>
      <h5 className="text-base font-bold my-6">{tableText.title}</h5>
      <Table className="max-w-[420px] text-center border-collapse border-[1px] border-[#edeae8] ">
        <Table.Thead>
          <Table.Tr>
            <Table.Th className="border-r-[1px]">
              {tableText.scoreHeader}
            </Table.Th>
            <Table.Th className="border-l-[1px]">
              {tableText.costHeader}
            </Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          <Table.Tr className="bg-[#f1f7f9] hover:bg-[#b3d3df] ">
            <Table.Td className="border-[1px] border-[#edeae8]">8</Table.Td>
            <Table.Td className="border-[1px] border-[#edeae8]">0</Table.Td>
          </Table.Tr>
          <Table.Tr className=" bg-[#d7e8ee] hover:bg-[#b3d3df]">
            <Table.Td className="border-[1px] border-[#edeae8]">9</Table.Td>
            <Table.Td className="border-[1px] border-[#edeae8]">1</Table.Td>
          </Table.Tr>
          <Table.Tr className="bg-[#f1f7f9]  hover:bg-[#b3d3df]">
            <Table.Td className="border-[1px] border-[#edeae8]">10</Table.Td>
            <Table.Td className="border-[1px] border-[#edeae8]">2</Table.Td>
          </Table.Tr>
          <Table.Tr className=" bg-[#d7e8ee] hover:bg-[#b3d3df]">
            <Table.Td className="border-[1px] border-[#edeae8]">11</Table.Td>
            <Table.Td className="border-[1px] border-[#edeae8]">3</Table.Td>
          </Table.Tr>
          <Table.Tr className="bg-[#f1f7f9]  hover:bg-[#b3d3df]">
            <Table.Td className="border-[1px] border-[#edeae8]">12</Table.Td>
            <Table.Td className="border-[1px] border-[#edeae8]">4</Table.Td>
          </Table.Tr>
          <Table.Tr className="bg-[#d7e8ee] hover:bg-[#b3d3df]">
            <Table.Td className="border-[1px] border-[#edeae8]">13</Table.Td>
            <Table.Td className="border-[1px] border-[#edeae8]">5</Table.Td>
          </Table.Tr>
          <Table.Tr className="bg-[#f1f7f9]  hover:bg-[#b3d3df]">
            <Table.Td className="border-[1px] border-[#edeae8]">14</Table.Td>
            <Table.Td className="border-[1px] border-[#edeae8]">7</Table.Td>
          </Table.Tr>
          <Table.Tr className=" bg-[#d7e8ee] hover:bg-[#b3d3df]">
            <Table.Td className="border-[1px] border-[#edeae8]">15</Table.Td>
            <Table.Td className="border-[1px] border-[#edeae8]">9</Table.Td>
          </Table.Tr>
        </Table.Tbody>
      </Table>
    </>
  );
}
export default AbilityScoresTable;
