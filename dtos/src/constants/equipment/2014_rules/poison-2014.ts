import Equipment from '~dtos/constants/equipment/equipment';
import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { Rarity } from '~dtos/enums/equipment/rarity';
import { MoneyType } from '~dtos/enums/money-type';
import { Source } from '~dtos/enums/source';

enum AffectType {
  INGESTED,
  INHALED,
  CONTACT,
  INJURY,
}

const affectedText = {
  en: {
    [AffectType.INGESTED]:
      '<strong>Ingestion.</strong> A creature must swallow an entire dose of ingested poison to suffer its effects. The dose can be delivered in food or a liquid. You may decide that a partial dose has a reduced effect, such as allowing advantage on the saving throw or dealing only half damage on a failed save.',
    [AffectType.INHALED]:
      "<strong>Inhaled.</strong> These poisons are powders or gases that take effect when inhaled. Blowing the powder or releasing the gas subjects creatures in a 5-foot cube to its effect. The resulting cloud dissipates immediately afterward. Holding one's breath is ineffective against inhaled poisons, as they affect nasal membranes, tear ducts, and other parts of the body.",
    [AffectType.CONTACT]:
      '<strong>Contact.</strong> Contact poison can be smeared on an object and remains potent until it is touched or washed off. A creature that touches contact poison with exposed skin suffers its effects.',
    [AffectType.INJURY]:
      '<strong>Injury.</strong> Injury poison can be applied to weapons, ammunition, trap components, and other objects that deal piercing or slashing damage and remains potent until delivered through a wound or washed off. A creature that takes piercing or slashing damage from an object coated with the poison is exposed to its effects.',
  },
  fr: {
    [AffectType.INGESTED]:
      "<strong>Ingestion.</strong> Une créature doit ingérer la dose complète de poison pour subir ses effets. Ce poison peut être administré mélangé à de la nourriture ou à une boisson. Vous pouvez décider qu'une dose partielle aura un effet moindre, par exemple en permettant un bonus au jet de sauvegarde ou en infligeant seulement la moitié des dégâts en cas de jet de sauvegarde raté.",
    [AffectType.INHALED]:
      "<strong>Par inhalation.</strong> Ces poisons sont des poudres ou des gaz qui exercent leur effet lorsqu'ils sont inhalés. Le simple fait de disperser la poudre ou de libérer le gaz affecte les créatures situées dans un cube de 1,5 m de côté. Le nuage de poison se dissipe ensuite immédiatement. Rester avec la respiration retenue est inefficace contre les poisons inhalés, car ils affectent les membranes nasales, les canaux lacrymaux et d'autres parties du corps.",
    [AffectType.CONTACT]:
      "<strong>Contact.</strong> Un poison à contact peut être appliqué sur un objet et reste actif jusqu'à ce qu'il soit touché ou éliminé par lavage. Toute créature qui entre en contact avec ce poison par la peau nue subit ses effets.",
    [AffectType.INJURY]:
      "<strong>Blessures.</strong> Ce poison peut être appliqué sur les armes, les munitions, les pièges et autres objets infligeant des dégâts perforants ou tranchants, et reste actif jusqu'à ce qu'il pénètre dans une plaie ou soit éliminé par lavage. Toute créature blessée par un objet imprégné de ce poison est exposée à ses effets.",
  },
};

const descriptionEn = (text: string, affectType?: AffectType) => ({
  paragraphs: [
    {
      content: affectType ? [text, affectedText.en[affectType]] : [text],
    },
  ],
});

const descriptionFr = (text: string, affectType?: AffectType) => ({
  paragraphs: [
    {
      content: affectType ? [text, affectedText.fr[affectType]] : [text],
    },
  ],
});

const base = (
  textEn: string,
  textFr: string,
  value: number,
  affectType?: AffectType,
) => ({
  image:"https://www.dndbeyond.com/content/1-1-108-0/skins/waterdeep/images/icons/equipment/poison.jpg",
  canStack: true,
  equipmentType: EquipmentType.POISON,
  weight: 0,
  cost: { value, currency: MoneyType.GOLD },
  rarity: Rarity.COMMON,
  isContainer: false,
  isMagical: false,
  requireAttunement: { needsAttunement: false },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
  descriptionEn: descriptionEn(textEn, affectType),
  descriptionFr: descriptionFr(textFr, affectType),
});

export const POISONS_2014: Equipment[] = [
  {
    name: EquipmentName.ASSASSINS_BLOOD,
    ...base(
      "A creature subjected to this poison must make a DC 10 Constitution saving throw. On a failed save, it takes 6 (1d12) poison damage and is poisoned for 24 hours. On a successful save, the creature takes half damage and isn't poisoned.",
      "Une créature exposée à ce poison doit effectuer un jet de sauvegarde de Constitution (DC 10). En cas de échec, elle subit 6 points de dégâts de poison (1d12) et est empoisonnée pendant 24 heures. En cas de réussite, elle subit la moitié des dégâts et n'est pas empoisonnée.",
      150,
      AffectType.INGESTED,
    ),
  },
  {
    name: EquipmentName.BURNT_OTHUR_FUMES,
    ...base(
      'A creature subjected to this poison must succeed on a DC 13 Constitution saving throw or take 10 (3d6) poison damage, and must repeat the saving throw at the start of each of its turns. On each successive failed save, the character takes 3 (1d6) poison damage. After three successful saves, the poison ends.',
      "Une créature exposée à ce poison doit réussir un jet de sauvegarde de Constitution (DC 13) ; sinon, elle subit 10 points de dégâts de poison (3d6). Elle doit répéter ce jet de sauvegarde au début de chacun de ses tours. À chaque échec, elle subit 3 points de dégâts de poison (1d6). Après trois jets de sauvegarde réussis, l'effet du poison cesse.",
      500,
      AffectType.INHALED,
    ),
  },
  {
    name: EquipmentName.CRAWLER_MUCUS,
    ...base(
      'This poison must be harvested from a dead or incapacitated crawler. A creature subjected to this poison must succeed on a DC 13 Constitution saving throw or be poisoned for 1 minute. The poisoned creature is paralyzed. The creature can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success.',
      "Ce poison doit être prélevé sur un crawler mort ou affaibli. Une créature exposée à ce poison doit réussir un jet de sauvegarde de Constitution (DC 13) ; sinon, elle sera empoisonnée pendant 1 minute et paralysée. La créature peut refaire le jet de sauvegarde à la fin de chaque tour ; un succès met fin à l'effet de l'empoisonnement.",
      200,
      AffectType.CONTACT,
    ),
  },
  {
    name: EquipmentName.DROW_POISON,
    ...base(
      'This poison is typically made only by the drow, and only in a place far removed from sunlight. A creature subjected to this poison must succeed on a DC 13 Constitution saving throw or be poisoned for 1 hour. If the saving throw fails by 5 or more, the creature is also unconscious while poisoned in this way. The creature wakes up if it takes damage or if another creature takes an action to shake it awake.',
      "Ce poison est généralement fabriqué uniquement par les drows, et uniquement dans un lieu à l'abri de la lumière du soleil. Une créature exposée à ce poison doit réussir un jet de sauvegarde de Constitution (DC 13) ; sinon, elle sera empoisonnée pendant une heure. Si le jet de sauvegarde échoue de 5 points ou plus, la créature sera également inconsciente tant que l'empoisonnement dure. La créature se réveillera si elle subit des dégâts ou si une autre créature prend une action pour la réveiller.",
      200,
      AffectType.INJURY,
    ),
  },
  {
    name: EquipmentName.ESSENCE_OF_ETHER,
    ...base(
      'A creature subjected to this poison must succeed on a DC 15 Constitution saving throw or become poisoned for 8 hours. The poisoned creature is unconscious. The creature wakes up if it takes damage or if another creature takes an action to shake it awake.',
      'Une créature exposée à ce poison doit réussir un jet de sauvegarde de Constitution (DC 15) ; sinon, elle sera empoisonnée pendant 8 heures. La créature empoisonnée est inconsciente. Elle se réveille si elle subit des dégâts ou si une autre créature prend une action pour la réveiller.',
      300,
      AffectType.INHALED,
    ),
  },
  {
    name: EquipmentName.MALICE,
    ...base(
      'A creature subjected to this poison must succeed on a DC 15 Constitution saving throw or become poisoned for 1 hour. The poisoned creature is blinded.',
      'Une créature exposée à ce poison doit réussir un jet de sauvegarde de Constitution (DC 15) ; sinon, elle sera empoisonnée pendant 1 heure. La créature empoisonnée est aveuglée.',
      250,
      AffectType.INHALED,
    ),
  },
  {
    name: EquipmentName.MIDNIGHT_TEARS,
    ...base(
      'A creature that ingests this poison suffers no effect until the stroke of midnight. If the poison has not been neutralized before then, the creature must succeed on a DC 17 Constitution saving throw, taking 31 (9d6) poison damage on a failed save, or half as much damage on a successful one.',
      "Une créature qui ingère ce poison ne subit aucun effet avant minuit. Si le poison n'est pas neutralisé d'ici là, la créature doit réussir un jet de sauvegarde de Constitution (DC 17) ; en cas de échec, elle subit 31 points de dégâts de poison (9d6), ou la moitié de ce montant en cas de réussite.",
      1500,
      AffectType.INGESTED,
    ),
  },
  {
    name: EquipmentName.OIL_OF_TAGGIT,
    ...base(
      'A creature subjected to this poison must succeed on a DC 13 Constitution saving throw or become poisoned for 24 hours. The poisoned creature is unconscious. The creature wakes up if it takes damage.',
      'Une créature exposée à ce poison doit réussir un jet de sauvegarde de Constitution (DC 13) ; sinon, elle sera empoisonnée pendant 24 heures. La créature empoisonnée est inconsciente. Elle se réveille si elle subit des dégâts.',
      400,
      AffectType.CONTACT,
    ),
  },
  {
    name: EquipmentName.PALE_TINCTURE,
    ...base(
      "A creature subjected to this poison must succeed on a DC 16 Constitution saving throw or take 3 (1d6) poison damage and become poisoned. The poisoned creature must repeat the saving throw every 24 hours, taking 3 (1d6) poison damage on a failed save. Until this poison ends, the damage the poison deals can't be healed by any means. After seven successful saving throws, the effect ends and the creature can heal normally.",
      "Une créature exposée à ce poison doit réussir un jet de sauvegarde de Constitution (DC 16) ; en cas de succès, elle subit 3 points de dégâts de poison (1d6) et est empoisonnée. La créature empoisonnée doit répéter ce jet de sauvegarde toutes les 24 heures ; en cas de échec, elle subit à nouveau 3 points de dégâts de poison (1d6). Tant que l'effet du poison persiste, les dégâts subis ne peuvent être soignés. Après sept jets de sauvegarde réussis, l'effet disparaît et la créature peut se soigner normalement.",
      250,
      AffectType.INGESTED,
    ),
  },
  {
    name: EquipmentName.POISON_BASIC,
    ...base(
      'You can use the poison in this vial to coat one slashing or piercing weapon or up to three pieces of ammunition. Applying the poison takes an action. A creature hit by the poisoned weapon or ammunition must succeed on a DC 10 Constitution saving throw or take 1d4 poison damage. Once applied, the poison retains potency for 1 minute before drying.',
      "Vous pouvez utiliser le poison contenu dans ce flacon pour imprégner une arme tranchante ou perforante, ou jusqu'à trois munitions. Appliquer le poison requiert une action. Une créature touchée par une arme ou une munition imprégnée de poison doit réussir un jet de sauvegarde de Constitution (DC 10) sous peine de subir 1d4 points de dégâts de poison. Une fois appliqué, le poison reste actif pendant une minute avant de sécher.",
      150,
    ),
  },
  {
    name: EquipmentName.PURPLE_WORM_POISON,
    ...base(
      'This poison must be harvested from a dead or incapacitated purple worm. A creature subjected to this poison must make a DC 19 Constitution saving throw, taking 42 (12d6) poison damage on a failed save, or half as much damage on a successful one.',
      'Ce poison doit être prélevé sur un ver violet mort ou affaibli. Une créature exposée à ce poison doit effectuer un jet de sauvegarde de Constitution (DC 19) ; en cas de échec, elle subit 42 points de dégâts de poison (12d6), ou la moitié de ce montant en cas de réussite.',
      2000,
      AffectType.INJURY,
    ),
  },
  {
    name: EquipmentName.SERPENT_VENOM,
    ...base(
      'This poison must be harvested from a dead or incapacitated giant poisonous snake. A creature subjected to this poison must succeed on a DC 11 Constitution saving throw, taking 10 (3d6) poison damage on a failed save, or half as much damage on a successful one.',
      'Ce poison doit être prélevé sur un serpent géant venimeux, mort ou immobilisé. Une créature exposée à ce poison doit réussir un jet de sauvegarde de Constitution (DC 11) ; en cas de échec, elle subit 10 points de dégâts de poison (3d6), ou la moitié de ces dégâts en cas de réussite.',
      200,
      AffectType.INJURY,
    ),
  },
  {
    name: EquipmentName.TORPOR,
    ...base(
      'A creature subjected to this poison must succeed on a DC 15 Constitution saving throw or become poisoned for 4d6 hours. The poisoned creature is incapacitated.',
      "Une créature exposée à ce poison doit réussir un jet de sauvegarde de Constitution (DC 15) ; sinon, elle sera empoisonnée pendant 4d6 heures. La créature empoisonnée est alors incapable d'agir.",
      600,
      AffectType.INGESTED,
    ),
  },
  {
    name: EquipmentName.TRUTH_SERUM,
    ...base(
      "A creature subjected to this poison must succeed on a DC 11 Constitution saving throw or become poisoned for 1 hour. The poisoned creature can't knowingly speak a lie, as if under the effect of a Zone of Truth spell.",
      "Une créature exposée à ce poison doit réussir un jet de sauvegarde de Constitution (DC 11) ; sinon, elle sera empoisonnée pendant 1 heure. La créature empoisonnée ne peut pas mentir sciemment, comme si elle était sous l'effet du sort « Zone de vérité ».",
      150,
      AffectType.INGESTED,
    ),
  },
  {
    name: EquipmentName.WYVERN_POISON,
    ...base(
      'This poison must be harvested from a dead or incapacitated wyvern. A creature subjected to this poison must make a DC 15 Constitution saving throw, taking 24 (7d6) poison damage on a failed save, or half as much damage on a successful one.',
      'Ce poison doit être prélevé sur un wyvern mort ou affaibli. Une créature exposée à ce poison doit effectuer un jet de sauvegarde de Constitution (DC 15) ; en cas de échec, elle subit 24 points de dégâts de poison (7d6), ou la moitié de ce montant en cas de réussite.',
      1200,
      AffectType.INJURY,
    ),
  },
];
