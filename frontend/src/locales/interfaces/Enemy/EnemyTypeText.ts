import { EnemyType } from "~dtos/enums/enemies/enemy-type";

export default interface EnemyTypeText {
  [EnemyType.ABERRATION]: string;
  [EnemyType.BEAST]: string;
  [EnemyType.CELESTIAL]: string;
  [EnemyType.CONSTRUCT]: string;
  [EnemyType.DRAGON]: string;
  [EnemyType.ELEMENTAL]: string;
  [EnemyType.FEY]: string;
  [EnemyType.FIEND]: string;
  [EnemyType.GIANT]: string;
  [EnemyType.HUMANOID]: string;
  [EnemyType.MONSTROSITY]: string;
  [EnemyType.OOZE]: string;
  [EnemyType.PLANT]: string;
  [EnemyType.UNDEAD]: string;
}
