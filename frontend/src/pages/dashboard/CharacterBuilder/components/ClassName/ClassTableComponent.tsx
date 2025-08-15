import { useState } from "react";
import Table from "@/components/Base/Table";
import { ClassTable } from "~dtos/constants/classes/character-class";

interface Props {
  readonly classTable: ClassTable;
  readonly lang: string;
}

export default function ClassTableComponent({ classTable, lang }: Props) {
  const numberOfRows = Math.max(
    classTable.columns?.[0]?.values.length ?? 0,
    classTable.spellsSlotsColumns?.[0]?.values.length ?? 0,
  );

  const levelRows = Array.from(
    {
      length: numberOfRows,
    },
    (_, i) => 20 - numberOfRows + i + 1,
  );

  const indexShift = 20 - numberOfRows + 1;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="overflow-x-auto rounded-lg shadow-lg">
      <Table className="min-w-full table-auto text-sm">
        <Table.Thead
          className="cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Table.Tr className="bg-gray-800 text-center text-white">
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
              <Table.Th colSpan={1} className="px-4 py-2" />

              {classTable.columns?.map((col) => (
                <Table.Th
                  key={`sub-header${col.key}`}
                  colSpan={1}
                  className="px-4 py-2"
                />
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
                  className="px-4 py-2 text-center font-semibold"
                >
                  {levelRow}
                </Table.Td>
                {classTable.columns?.map((col) => {
                  const value = col.values[levelRow - indexShift];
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
                  const value = spellCol.values[levelRow - indexShift];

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
