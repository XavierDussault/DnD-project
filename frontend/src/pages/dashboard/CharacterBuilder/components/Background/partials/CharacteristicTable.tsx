import Table from "@/components/Base/Table";
import { ShortDescription } from "~dtos/utils/DescriptionText";

interface Props {
  readonly title: string;
  readonly characteristics: ShortDescription[];
  readonly addText: string;
  readonly randomText: string;
  readonly lang: string;
}

function CharacteristicTable({
  title,
  addText,
  randomText,
  characteristics,
  lang,
}: Props) {
  return (
    <Table className="mb-5 mt-2.5 w-full border-collapse border border-[#edeae8] text-[15px]">
      <Table.Thead>
        <Table.Tr>
          <Table.Th className="border border-b-2 border-[#edeae8] bg-white px-2.5 py-5 text-center text-sm font-bold leading-[1.3] text-[#242527]">
            {`d${characteristics.length}`}
          </Table.Th>
          <Table.Th className="border border-b-2 border-[#edeae8] bg-white px-2.5 py-5 text-left text-sm font-bold leading-[1.3] text-[#242527]">
            {title}
          </Table.Th>
          <Table.Th className="border border-b-2 border-[#edeae8] bg-white px-2.5 py-5 text-center text-sm font-bold leading-[1.3] text-[#242527]">
            <button
              className="font-normal inline-block min-h-[22px] min-w-[43px] rounded-[3px] border border-transparent bg-[#c53131] p-[5px] text-[8px] uppercase text-white transition-all duration-[50ms]  hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] "
              type="button"
            >
              {randomText}
            </button>
          </Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {characteristics.map((characteristic, index) => {
          const key = `suggested-${title}.${index}`;
          return (
            <Table.Tr key={key}>
              <Table.Td>{index + 1}</Table.Td>
              <Table.Td>
                {lang === "en" ? characteristic.en : characteristic.fr}
              </Table.Td>
              <Table.Td>
                <button
                  className="font-normal inline-block min-h-[22px] min-w-[43px] rounded-[3px] border border-transparent bg-[#c53131] p-[5px] text-[8px] uppercase text-white transition-all duration-[50ms]  hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] "
                  type="button"
                >
                  {addText}
                </button>
              </Table.Td>
            </Table.Tr>
          );
        })}
      </Table.Tbody>
    </Table>
  );
}

export default CharacteristicTable;
