import { EnemyType } from "~dtos/enums/enemies/enemy-type";

type EnemyTypeText = {
  [key in EnemyType]: string;
};

export default EnemyTypeText;
