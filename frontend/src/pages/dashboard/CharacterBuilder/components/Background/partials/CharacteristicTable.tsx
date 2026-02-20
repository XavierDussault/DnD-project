import Table from "@/components/Base/Table";
import useCharacterBackground from "@/pages/dashboard/Characters/hooks/useCharacterBackground";
import { toastSuccess } from "@/utils/notification";
import parse from "html-react-parser";
import { Trans } from "react-i18next";
import { Character } from "~dtos/dto/character-dto";
import { ShortDescription } from "~dtos/utils/DescriptionText";

interface Props {
  readonly title: string;
  readonly character: Character;
  readonly characteristics: ShortDescription[];
  readonly sectionKey: "personality" | "ideals" | "bonds" | "flaws";
  readonly addText: string;
  readonly randomText: string;
  readonly lang: string;
  readonly toastText?: string;
}

function CharacteristicTable({
  title,
  character,
  addText,
  randomText,
  characteristics,
  sectionKey,
  lang,
  toastText = "",
}: Props) {
  const { updateCharacteristics } = useCharacterBackground(character.id);

  const handleUpdateCharacteristics = (value: string) => {
    updateCharacteristics(
      {
        [sectionKey]: (character.characteristics[sectionKey] ?? "").concat(
          character.characteristics[sectionKey] ? `\n${value}` : value,
        ),
      },
      { onSuccess: () => toastText && toastSuccess(toastText) },
    );
  };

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
              className="min-h-5.5 min-w-10.75 p-1.25 duration-50 inline-block rounded-[3px] border border-transparent bg-[#c53131] text-[8px] font-normal uppercase text-white transition-all  hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] "
              type="button"
              onClick={() => {
                const randomIndex = Math.floor(
                  Math.random() * characteristics.length,
                );
                const characteristic = characteristics[randomIndex] ?? {
                  en: "",
                  fr: "",
                };
                handleUpdateCharacteristics(
                  lang === "en" ? characteristic.en : characteristic.fr,
                );
              }}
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
                <Trans>
                  <p className="m-0 list-disc font-roboto font-normal">
                    {parse(
                      lang === "en" ? characteristic.en : characteristic.fr,
                    )}
                  </p>
                </Trans>
              </Table.Td>
              <Table.Td>
                <button
                  className="min-h-5.5 min-w-10.75 p-1.25 duration-50 inline-block rounded-[3px] border border-transparent bg-[#c53131] text-[8px] font-normal uppercase text-white transition-all  hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] "
                  type="button"
                  onClick={() =>
                    handleUpdateCharacteristics(
                      lang === "en" ? characteristic.en : characteristic.fr,
                    )
                  }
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
