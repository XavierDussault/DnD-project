import { HumanoidRace } from "~dtos/enums/enemies/humanoid-race";

type HumanoidRaceText = {
  [key in HumanoidRace]: string;
};

export default HumanoidRaceText;
