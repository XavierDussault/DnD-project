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
import { characterHasFeat } from "~dtos/utils/featUtils";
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
  const hasTavernBrawler = characterHasFeat(character, FeatName.TAVERN_BRAWLER);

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
    "You make a melee attack using your body to deal one of the following effects:<br/><strong>Damage.</strong> You make an attack roll against the creature, and on a hit, you deal 1 + STR bludgeoning damage.<br/><strong>Grapple.</strong> You make a Strength (Athletics) check contested by the target's Strength (Athletics) or Dexterity (Acrobatics) check. If you succeed, the target is grappled.<br/><strong>Shove.</strong> You make a Strength (Athletics) check contested by the target's Strength (Athletics) or Dexterity (Acrobatics) check. If you succeed, you either push the target 5 ft. away or knock it prone.",
  shortDescriptionFr:
    "Vous effectuez une attaque de mêlée qui implique votre corps pour infliger l'un des effets suivants :<br/><strong>Dégâts.</strong> Vous effectuez un jet d'attaque contre la créature, et en cas de réussite, vous infligez 1 + MOD. FOR dégâts contondants.<br/><strong>Agripper.</strong> Vous effectuez un test de Force (Athlétisme) opposé au test de Force (Athlétisme) ou de Dextérité (Acrobaties) de la cible. En cas de réussite, la cible est agrippée.<br/><strong>Bousculer.</strong> Vous effectuez un test de Force (Athlétisme) opposé au test de Force (Athlétisme) ou de Dextérité (Acrobaties) de la cible. En cas de réussite, vous repoussez la cible de 5 pieds ou vous la jetez à terre.",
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
            "Instead of using a weapon to make a melee weapon attack, you can use a punch, kick, head-butt, or similar forceful blow (none of which count as weapons). You are proficient with your unarmed strikes.",
            "<strong>Damage.</strong> You make an attack roll against the target. Your bonus to the roll equals your Strength modifier plus your proficiency bonus. On a hit, the target takes bludgeoning damage equal to 1 plus your Strength modifier.",
            "<strong>Grapple.</strong> When you take the Attack action, you can replace one of your attacks with a grapple. Using at least one free hand, you make a Strength (Athletics) check contested by the target's Strength (Athletics) or Dexterity (Acrobatics) check (the target chooses). If you succeed, the target has the grappled condition. The target must be no more than one size larger than you.",
            "<strong>Shove.</strong> When you take the Attack action, you can replace one of your attacks with a shove. You make a Strength (Athletics) check contested by the target's Strength (Athletics) or Dexterity (Acrobatics) check (the target chooses). If you succeed, you either knock the target prone or push it 5 feet away from you. The target must be no more than one size larger than you.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Au lieu d'utiliser une arme pour effectuer une attaque de mêlée, vous pouvez donner un coup de poing, de pied, de tête ou un coup de force similaire (aucun ne compte comme une arme). Vous maîtrisez vos frappes à mains nues.",
            "<strong>Dégâts.</strong> Vous effectuez un jet d'attaque contre la cible. Votre bonus au jet est égal à votre modificateur de Force plus votre bonus de maîtrise. En cas de réussite, la cible subit des dégâts contondants égaux à 1 plus votre modificateur de Force.",
            "<strong>Agripper.</strong> Lorsque vous prenez l'action Attaque, vous pouvez remplacer l'une de vos attaques par une prise. En utilisant au moins une main libre, vous effectuez un test de Force (Athlétisme) opposé au test de Force (Athlétisme) ou de Dextérité (Acrobaties) de la cible, à son choix. En cas de réussite, la cible subit la condition Agrippé. La cible ne doit pas dépasser votre taille de plus d'une catégorie.",
            "<strong>Bousculer.</strong> Lorsque vous prenez l'action Attaque, vous pouvez remplacer l'une de vos attaques par une bousculade. Vous effectuez un test de Force (Athlétisme) opposé au test de Force (Athlétisme) ou de Dextérité (Acrobaties) de la cible, à son choix. En cas de réussite, vous jetez la cible à terre ou vous la repoussez de 5 pieds. La cible ne doit pas dépasser votre taille de plus d'une catégorie.",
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
    "Agripper",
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
    CombatActionsKey.CAST_A_SPELL,
    "Cast a Spell",
    "Lancer un sort",
    TimeUnit.ACTION,
  ),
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
    CombatActionsKey.USE_AN_OBJECT,
    "Use an Object",
    "Utiliser un objet",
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
