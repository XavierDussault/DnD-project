import { createRef, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Menu } from "@/components/Base/Headless";
import Lucide from "@/components/Base/Lucide";
import Table from "@/components/Base/Table";
import useMyCharacters from "../hooks/useMyCharacters";

import { Character } from "~dtos/dto/character-dto";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import Loading from "@/components/Loading";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";

interface Props {
  readonly character: Character;
  readonly handleCharacterClick: () => void;
  readonly handleEditCharacterClick: () => void;
}

export function CharacterTableRow({
  character,
  handleCharacterClick,
  handleEditCharacterClick,
}: Props) {
  const { t } = useTranslation(["characters"]);
  const classNames = t(`classNames`, {
    returnObjects: true,
  }) as CharacterClassText;

  const species = t(`species`, {
    returnObjects: true,
  }) as SpeciesNameText;

  const menuButtonRef = createRef<HTMLDivElement>();
  const [menuPlacement, setMenuPlacement] = useState<"top-end" | "bottom-end">(
    "bottom-end",
  );
  const { deleteCharacter, isPending } = useMyCharacters();

  const handleDeleteCharacterClick = () => {
    deleteCharacter(character);
  };

  useEffect(() => {
    const checkMenuPosition = () => {
      if (menuButtonRef.current) {
        const rect = menuButtonRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;

        if (spaceBelow < 200 && spaceAbove > spaceBelow) {
          setMenuPlacement("top-end");
        } else {
          setMenuPlacement("bottom-end");
        }
      }
    };

    checkMenuPosition();
    window.addEventListener("resize", checkMenuPosition);

    return () => {
      window.removeEventListener("resize", checkMenuPosition);
    };
  }, []);

  useEffect(() => {
    const checkMenuPosition = () => {
      if (menuButtonRef.current) {
        const rect = menuButtonRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;

        if (spaceBelow < 200) {
          setMenuPlacement("top-end");
        } else {
          setMenuPlacement("bottom-end");
        }
      }
    };

    checkMenuPosition();
    window.addEventListener("resize", checkMenuPosition);

    return () => {
      window.removeEventListener("resize", checkMenuPosition);
    };
  }, []);

  if (isPending) {
    return <Loading />;
  }

  return (
    <Table.Tr key={character.id} className="[&_td]:last:border-b-0">
      <Table.Td className="w-80 border-dashed py-4 dark:bg-darkmode-600">
        <div className="flex items-center ">
          <div
            role="none"
            className="zoom-in flex hover:shadow-none"
            onClick={handleEditCharacterClick}
            onKeyDown={(e) => handleKeyboardEvent(e, handleEditCharacterClick)}
          >
            {
              // TODO add image
            }
            <div className="ml-3.5 flex flex-col">
              <span className="whitespace-nowrap font-medium">
                {character.name}
              </span>
            </div>
          </div>
        </div>
      </Table.Td>
      <Table.Td className="border-dashed py-4 dark:bg-darkmode-600">
        {character.maxLevel}
        <div className="mt-0.5 whitespace-nowrap text-xs text-slate-500" />
      </Table.Td>
      <Table.Td className="border-dashed py-4 dark:bg-darkmode-600">
        {character.species?.name
          ? species[character.species?.name]
          : t("attributes.noSpecies")}
        <div className="mt-0.5 whitespace-nowrap text-xs text-slate-500" />
      </Table.Td>
      <Table.Td className="border-dashed py-4 dark:bg-darkmode-600">
        {character.classes.length
          ? character.classes
              .map((className) => classNames[className.name])
              .join("/")
          : t("attributes.noClass")}
        <div className="mt-0.5 whitespace-nowrap text-xs text-slate-500" />
      </Table.Td>

      <Table.Td className="relative border-dashed py-4 dark:bg-darkmode-600">
        <div className="flex items-center justify-center" ref={menuButtonRef}>
          <Menu className="h-5">
            <Menu.Button className="size-5 text-slate-500">
              <Lucide
                icon="MoreVertical"
                className="size-5 fill-slate-400/70 stroke-slate-400/70"
              />
            </Menu.Button>
            <Menu.Items className="w-40" placement={menuPlacement}>
              <Menu.Item onClick={handleCharacterClick}>
                <Lucide icon="Eye" className="mr-2 size-4" />
                {t("actions.view")}
              </Menu.Item>
              <Menu.Item onClick={handleEditCharacterClick}>
                <Lucide icon="Pencil" className="mr-2 size-4" />{" "}
                {t("actions.edit")}
              </Menu.Item>
              <Menu.Item
                className="text-sm text-red-700 hover:bg-red-100 hover:text-red-900"
                onClick={handleDeleteCharacterClick}
              >
                <Lucide icon="Trash2" className="mr-2 size-4" />
                {t("actions.delete")}
              </Menu.Item>
            </Menu.Items>
          </Menu>
        </div>
      </Table.Td>
    </Table.Tr>
  );
}
