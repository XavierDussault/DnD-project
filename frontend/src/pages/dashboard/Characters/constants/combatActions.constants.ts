// combatActions.constants.ts
import { MONK_2014 } from "~dtos/constants/classes/Monk";
import { getAbilityScoreModifier } from "~dtos/constants/utils/abilities-utils";
import {
  getClassLevel,
  getDamageDiceByTable,
} from "~dtos/constants/utils/classes-utils";
import { Character } from "~dtos/dto/character-dto";
import { Damage } from "~dtos/dto/damage";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { FeatName } from "~dtos/enums/feat-name";
import { FightingStyleName } from "~dtos/enums/fighting-style-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { ActionGrant } from "~dtos/types/action-grant";
import { getChosenFightingStyles } from "~dtos/utils/fightingStyleUtils";
import { SupportedResolvedAction } from "../partials/actions/attackTable/AttackTable";
import { isShieldEquipped } from "../utils/armorClassUtils";
import { CombatActionsKey } from "../utils/enum/combat-actions-keys";
import { countEquippedWeapons } from "../utils/fightingStyleUtils";

function createCombatAction(
  key: CombatActionsKey,
  nameEn: string,
  nameFr: string,
  actionTime: TimeUnit,
): Extract<ActionGrant, { kind: "action" }> & {
  combatActionKey: CombatActionsKey;
} {
  return {
    nameEn,
    nameFr,
    actionTime,
    combatActionKey: key,
    kind: "action",
    shortDescriptionEn: "",
    shortDescriptionFr: "",
    isGranted: true,
  };
}

function resolveUnarmedStrikeAbility(
  character: Character,
  equippedItems: Inventory["items"],
): Ability {
  const monkLevel = getClassLevel(character, ClassName.MONK);
  if (monkLevel <= 0) {
    return Ability.STRENGTH;
  }

  const strMod = getAbilityScoreModifier(
    Ability.STRENGTH,
    character.abilityScores,
    equippedItems,
  );
  const dexMod = getAbilityScoreModifier(
    Ability.DEXTERITY,
    character.abilityScores,
    equippedItems,
  );
  return dexMod > strMod ? Ability.DEXTERITY : Ability.STRENGTH;
}

function hasFeat(character: Character, featName: FeatName): boolean {
  return [
    ...character.choices.classSelection,
    ...character.choices.species,
  ].some((choice) => choice.value === featName);
}

function getUnarmedFightingDie(
  character: Character,
  equippedItems: Inventory["items"],
): number {
  const hasUnarmedFighting = getChosenFightingStyles(character).some(
    ({ name }) => name === FightingStyleName.UNARMED_FIGHTING,
  );
  if (!hasUnarmedFighting) {
    return 0;
  }

  const hasFreeHands =
    countEquippedWeapons(equippedItems) === 0 &&
    !isShieldEquipped(equippedItems);
  return hasFreeHands ? 8 : 6;
}

function resolveUnarmedStrikeDamage(
  character: Character,
  equippedItems: Inventory["items"],
): Damage {
  const monkLevel = getClassLevel(character, ClassName.MONK);
  const hasTavernBrawler = hasFeat(character, FeatName.TAVERN_BRAWLER);

  let dieValue = 0;
  if (monkLevel > 0) {
    dieValue = getDamageDiceByTable(
      monkLevel,
      "martialArts",
      DamageType.BLUDGEONING,
      MONK_2014.table,
    ).value.dieValue;
  }
  if (hasTavernBrawler) {
    dieValue = Math.max(dieValue, 4);
  }
  dieValue = Math.max(
    dieValue,
    getUnarmedFightingDie(character, equippedItems),
  );

  if (dieValue > 0) {
    return { type: DamageType.BLUDGEONING, value: { amount: 1, dieValue } };
  }

  return { type: DamageType.BLUDGEONING, value: 1 };
}

const UNARMED_STRIKE_ACTION: Extract<ActionGrant, { kind: "attack" }> = {
  kind: "attack",
  nameEn: "Unarmed Strike",
  nameFr: "Frappe à mains nues",
  actionTime: TimeUnit.ACTION,
  isGranted: true,
  attack: {
    attackAbility: resolveUnarmedStrikeAbility,
    damageDice: resolveUnarmedStrikeDamage,
    reach: 5,
  },
  shortDescriptionEn:
    "You make a melee attack using your body to deal one of the following effects:<br/><strong>Damage.</strong> You make an attack roll against the creature, and on a hit, you deal 1 + STR Bludgeoning damage.<br/><strong>Grapple.</strong> The target must succeed on a STR/DEX (it chooses which) saving throw (DC = 8 + PB + STR) or it has the Grappled condition.<br/><strong>Shove.</strong> The target must succeed on a STR/DEX (it chooses which) saving throw (DC = 8 + PB + STR) or you can either push it 5 ft. away or cause it to have the Prone condition.",
  shortDescriptionFr:
    "Vous effectuez une attaque de mêlée qui implique votre corps pour infliger l'un des effets suivants :<br/><strong>Dégâts.</strong> Vous effectuez un jet d'attaque contre la créature, et en cas de réussite, vous infligez 1 + MOD. FOR dégâts contondants.<br/><strong>Aggriper.</strong> La cible doit réussir un jet de sauvegarde de FOR/DEX (elle choisit laquelle) (DC = 8 + Bonus de maîtrise + FOR) ou elle subit la condition Aggripé.<br/><strong>Pousser.</strong> La cible doit réussir un jet de sauvegarde de FOR/DEX (elle choisit laquelle) (DC = 8 + Bonus de maîtrise + FOR) ou vous pouvez soit la pousser de 5 pieds, soit l'envoyé à terre.",
};

export const UNARMED_STRIKE_RESOLVED_ACTION: SupportedResolvedAction = {
  grant: UNARMED_STRIKE_ACTION,
  trackingId: "constant:unarmed-strike",
  owner: {
    kind: "constant",
    titleEn: "Unarmed Strike",
    titleFr: "Frappe à mains nues",
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "Instead of using a weapon to make a melee attack, you can use a punch, kick, head-butt, or similar forceful blow. In game terms, this is an Unarmed Strike—a melee attack that involves you using your body to damage, grapple, or shove a target within 5 feet of you.",
            "Whenever you use your Unarmed Strike, choose one of the following options for its effect.",
            "<strong>Damage.</strong> You make an attack roll against the target. Your bonus to the roll equals your Strength modifier plus your Proficiency Bonus. On a hit, the target takes Bludgeoning damage equal to 1 plus your Strength modifier.",
            "<strong>Grapple.</strong> The target must succeed on a Strength or Dexterity saving throw (it chooses which), or it has the Grappled condition. The DC for the saving throw and any escape attempts equals 8 plus your Strength modifier and Proficiency Bonus. This grapple is possible only if the target is no more than one size larger than you and if you have a hand free to grab it.",
            "<strong>Shove.</strong> The target must succeed on a Strength or Dexterity saving throw (it chooses which), or you either push it 5 feet away or cause it to have the Prone condition. The DC for the saving throw equals 8 plus your Strength modifier and Proficiency Bonus. This shove is possible only if the target is no more than one size larger than you.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Au lieu d'utiliser une arme pour effectuer une attaque de mêlée, vous pouvez donner un coup de poing, de pied, de tête ou un coup de force similaire. En termes de jeu, il s'agit d'une Frappe à mains nues — une attaque de mêlée qui implique l'utilisation de votre corps pour infliger des dégâts, agripper ou pousser une cible à 5 pieds ou moins de vous.",
            "Chaque fois que vous utilisez votre Frappe à mains nues, choisissez l'un des effets suivants.",
            "<strong>Dégâts.</strong> Vous effectuez un jet d'attaque contre la cible. Votre bonus au jet est égal à votre modificateur de Force plus votre bonus de maîtrise. En cas de réussite, la cible subit des dégâts contondants égaux à 1 plus votre modificateur de Force.",
            "<strong>Agripper.</strong> La cible doit réussir un jet de sauvegarde de Force ou de Dextérité (elle choisit lequel), sinon elle subit la condition Agrippée. Le DC du jet de sauvegarde et de toute tentative d'évasion est égal à 8 plus votre modificateur de Force et votre bonus de maîtrise. Cette prise n'est possible que si la cible n'est pas plus d'une catégorie de taille plus grande que vous et que vous avez une main libre pour la saisir.",
            "<strong>Pousser.</strong> La cible doit réussir un jet de sauvegarde de Force ou de Dextérité (elle choisit lequel), sinon vous la repoussez de 5 pieds ou lui infligez la condition Prostrée. Le DC du jet de sauvegarde est égal à 8 plus votre modificateur de Force et votre bonus de maîtrise. Cette poussée n'est possible que si la cible n'est pas plus d'une catégorie de taille plus grande que vous.",
          ],
        },
      ],
    },
  },
};

export const COMBAT_ACTIONS = [
  createCombatAction(
    CombatActionsKey.ATTACK,
    "Attack",
    "Attaque",
    TimeUnit.ACTION,
  ),
  createCombatAction(CombatActionsKey.DASH, "Dash", "Foncer", TimeUnit.ACTION),
  createCombatAction(
    CombatActionsKey.DISENGAGE,
    "Disengage",
    "Se désengager",
    TimeUnit.ACTION,
  ),
  createCombatAction(
    CombatActionsKey.DODGE,
    "Dodge",
    "Esquiver",
    TimeUnit.ACTION,
  ),
  createCombatAction(
    CombatActionsKey.GRAPPLE,
    "Grapple",
    "Empoigner",
    TimeUnit.ACTION,
  ),
  createCombatAction(CombatActionsKey.HELP, "Help", "Aider", TimeUnit.ACTION),
  createCombatAction(
    CombatActionsKey.HIDE,
    "Hide",
    "Se cacher",
    TimeUnit.ACTION,
  ),
  createCombatAction(
    CombatActionsKey.IMPROVISE,
    "Improvise",
    "Improviser",
    TimeUnit.ACTION,
  ),
  createCombatAction(
    CombatActionsKey.INFLUENCE,
    "Influence",
    "Influencer",
    TimeUnit.ACTION,
  ),
  createCombatAction(CombatActionsKey.MAGIC, "Magic", "Magie", TimeUnit.ACTION),
  createCombatAction(
    CombatActionsKey.READY,
    "Ready",
    "Se préparer",
    TimeUnit.ACTION,
  ),
  createCombatAction(
    CombatActionsKey.SEARCH,
    "Search",
    "Chercher",
    TimeUnit.ACTION,
  ),
  createCombatAction(
    CombatActionsKey.SHOVE,
    "Shove",
    "Bousculer",
    TimeUnit.ACTION,
  ),
  createCombatAction(
    CombatActionsKey.STUDY,
    "Study",
    "Étudier",
    TimeUnit.ACTION,
  ),
  createCombatAction(
    CombatActionsKey.UTILIZE,
    "Utilize",
    "Utiliser",
    TimeUnit.ACTION,
  ),
  createCombatAction(
    CombatActionsKey.TWO_WEAPON_FIGHTING,
    "Two-Weapon Fighting",
    "Combat à deux armes",
    TimeUnit.BONUS_ACTION,
  ),
  createCombatAction(
    CombatActionsKey.OPPORTUNITY_ATTACK,
    "Opportunity Attack",
    "Attaque d'opportunité",
    TimeUnit.REACTION,
  ),
  createCombatAction(
    CombatActionsKey.INTERACT_WITH_OBJECT,
    "Interact with an Object",
    "Interagir avec un objet",
    TimeUnit.SPECIAL,
  ),
];
