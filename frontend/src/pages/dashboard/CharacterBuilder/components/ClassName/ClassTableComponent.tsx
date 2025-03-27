import Table from "@/components/Base/Table";
import { useState } from "react";
import { ClassTable } from "~dtos/constants/classes/character-class";

interface Props {
  readonly classTable: ClassTable;
  readonly lang: string;
}

const levelRows = Array.from({ length: 20 }, (_, i) => i + 1);

export default function ClassTableComponent({ classTable, lang }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="overflow-x-auto rounded-lg shadow-lg">
      <Table className="min-w-full table-auto text-sm">
        <Table.Thead
          className="cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Table.Tr className="bg-gray-800 text-white text-center">
            <Table.Th className="px-4 py-2" colSpan={1}>
              {lang === "fr" ? "Niveau" : "Level"}
            </Table.Th>

            {classTable.columns?.map((col) => (
              <Table.Th
                key={col.key}
                colSpan={1}
                className="px-4 py-2 text-center"
              >
                {lang === "fr" ? col.title.fr : col.title.en}
              </Table.Th>
            ))}

            {classTable.spellsSlotsColumns && (
              <Table.Th
                colSpan={classTable.spellsSlotsColumns.length}
                className="px-4 py-2 text-center"
              >
                {lang === "fr"
                  ? "— Emplacements de sorts par niveau de sort —"
                  : "— Spell Slots per Spell Level —"}
              </Table.Th>
            )}
          </Table.Tr>

          {classTable.spellsSlotsColumns && (
            <Table.Tr className="bg-gray-700 text-white">
              <Table.Th colSpan={1} className="px-4 py-2"></Table.Th>

              {classTable.columns?.map((col) => (
                <Table.Th
                  key={`sub-header${col.key}`}
                  colSpan={1}
                  className="px-4 py-2"
                ></Table.Th>
              ))}

              {classTable.spellsSlotsColumns.map((spellCol) => (
                <Table.Th
                  key={`spellCol-header-${spellCol.level}`}
                  className="px-4 py-2 text-center"
                >
                  {spellCol.level}
                </Table.Th>
              ))}
            </Table.Tr>
          )}
        </Table.Thead>
        {isOpen && (
          <Table.Tbody>
            {levelRows.map((levelRow) => (
              <Table.Tr
                key={levelRow}
                className={levelRow % 2 === 0 ? "bg-gray-100" : "bg-white"}
              >
                <Table.Td
                  colSpan={1}
                  className="px-4 py-2 font-semibold text-center"
                >
                  {levelRow}
                </Table.Td>
                {classTable.columns?.map((col) => {
                  const value = col.values[levelRow - 1];
                  return (
                    <Table.Td
                      colSpan={1}
                      key={col.key}
                      className="px-4 py-2 text-center"
                    >
                      {value !== 0 ? value : "—"}
                    </Table.Td>
                  );
                })}
                {classTable.spellsSlotsColumns?.map((spellCol, index) => {
                  const id = `spell-data-lv${levelRow}-slot${index}`;
                  const value = spellCol.values[levelRow - 1];

                  return (
                    <Table.Td
                      colSpan={1}
                      key={id}
                      className="px-4 py-2 text-center"
                    >
                      {value !== 0 ? value : "—"}
                    </Table.Td>
                  );
                })}
              </Table.Tr>
            ))}
          </Table.Tbody>
        )}
      </Table>
    </div>
  );
}
