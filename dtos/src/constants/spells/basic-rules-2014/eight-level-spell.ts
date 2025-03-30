import { ClassName } from "~dtos/enums/class-name";
import { Source } from "~dtos/enums/source";
import { TimeUnit } from "~dtos/enums/time-unit";
import {
  ABJURATION,
  CONJURATION,
  ENCHANTMENT,
  EVOCATION,
  NECROMANCY,
  TRANSMUTATION,
} from "../school-of-magic";
import Spell from "../spell";
import { SpellName } from "./spell-name";
import { CUBE, SPHERE } from "../area-shape";
import { Ability } from "~dtos/enums/ability";
import { SpellComponent } from "~dtos/enums/spells/spellComponents";

export const ANIMAL_SHAPES: Spell = {
  name: SpellName.ANIMAL_SHAPES,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Your magic turns others into beasts. Choose any number of willing creatures that you can see within range. You transform each target into the form of a Large or smaller beast with a challenge rating of 4 or lower. On subsequent turns, you can use your action to transform affected creatures into new forms.",
          "The transformation lasts for the duration for each target, or until the target drops to 0 hit points or dies. You can choose a different form for each target. A target's game statistics are replaced by the statistics of the chosen beast, though the target retains its alignment and Intelligence, Wisdom, and Charisma scores. The target assumes the hit points of its new form, and when it reverts to its normal form, it returns to the number of hit points it had before it transformed. If it reverts as a result of dropping to 0 hit points, any excess damage carries over to its normal form. As long as the excess damage doesn't reduce the creature's normal form to 0 hit points, it isn't knocked unconscious. The creature is limited in the actions it can perform by the nature of its new form, and it can't speak or cast spells.",
          "The target's gear melds into the new form. The target can't activate, wield, or otherwise benefit from any of its equipment.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre magie transforme les autres en bêtes. Choisissez n'importe quel nombre de créatures consentantes que vous pouvez voir à portée. Vous transformez chaque cible en une bête de taille Grande ou plus petite avec un indice de défi de 4 ou moins. Lors des tours suivants, vous pouvez utiliser votre action pour transformer les créatures affectées en de nouvelles formes.",
          "La transformation dure pendant la durée de chaque cible, ou jusqu'à ce que la cible tombe à 0 point de vie ou meure. Vous pouvez choisir une forme différente pour chaque cible. Les statistiques de jeu d'une cible sont remplacées par les statistiques de la bête choisie, bien que la cible conserve son alignement et ses scores d'Intelligence, de Sagesse et de Charisme. La cible reprend les points de vie de sa nouvelle forme, et lorsqu'elle revient à sa forme normale, elle retrouve le nombre de points de vie qu'elle avait avant sa transformation. Si elle revient à sa forme normale à cause d'une chute à 0 point de vie, tout excès de dégâts est reporté sur sa forme normale. Tant que l'excès de dégâts ne réduit pas la forme normale de la créature à 0 point de vie, elle n'est pas assommée. La créature est limitée dans les actions qu'elle peut effectuer par la nature de sa nouvelle forme, et elle ne peut ni parler ni lancer de sorts.",
          "L'équipement de la cible se fond dans la nouvelle forme. La cible ne peut pas activer, manier ou bénéficier d'une quelconque manière de son équipement.",
        ],
      },
    ],
  },
};

export const ANTIMAGIC_FIELD: Spell = {
  name: SpellName.ANTIMAGIC_FIELD,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 10, type: SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of powdered iron or iron filings",
      fr: "Une pincée de poudre de fer ou de limaille de fer",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A 10-foot-radius invisible sphere of antimagic surrounds you. This area is divorced from the magical energy that suffuses the multiverse. Within the sphere, spells can't be cast, summoned creatures disappear, and even magic items become mundane. Until the spell ends, the sphere moves with you, centered on you.",
          "Spells and other magical effects, except those created by an artifact or a deity, are suppressed in the sphere and can't protrude into it. A slot expended to cast a suppressed spell is consumed. While an effect is suppressed, it doesn't function, but the time it spends suppressed counts against its duration.",
          "<strong>Targeted Effects.</strong> Spells and other magical effects, such as magic missile and charm person, that target a creature or an object in the sphere have no effect on that target.",
          "<strong>Areas of Magic.</strong> The area of another spell or magical effect, such as fireball, can't extend into the sphere. If the sphere overlaps an area of magic, the part of the area that is covered by the sphere is suppressed. For example, the flames created by a wall of fire are suppressed within the sphere, creating a gap in the wall if the overlap is large enough.",
          "<strong>Spells.</strong> Any active spell or other magical effect on a creature or an object in the sphere is suppressed while the creature or object is in it.",
          "<strong>Magic Items.</strong> The properties and powers of magic items are suppressed in the sphere. For example, a longsword, +1 in the sphere functions as a nonmagical longsword.",
          "A magic weapon's properties and powers are suppressed if it is used against a target in the sphere or wielded by an attacker in the sphere. If a magic weapon or a piece of magic ammunition fully leaves the sphere (for example, if you fire a magic arrow or throw a magic spear at a target outside the sphere), the magic of the item ceases to be suppressed as soon as it exits.",
          "<strong>Magical Travel.</strong> Teleportation and planar travel fail to work in the sphere, whether the sphere is the destination or the departure point for such magical travel. A portal to another location, world, or plane of existence, as well as an opening to an extradimensional space such as that created by the rope trick spell, temporarily closes while in the sphere.",
          "<strong>Creatures and Objects.</strong> A creature or object summoned or created by magic temporarily winks out of existence in the sphere. Such a creature instantly reappears once the space the creature occupied is no longer within the sphere.",
          "<strong>Dispel Magic.</strong> Spells and magical effects such as Dispel Magic have no effect on the sphere. Likewise, the spheres created by different antimagic field spells don't nullify each other.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une sphère invisible d'antimagie de 10 pieds de rayon vous entoure. Cette zone est séparée de l'énergie magique qui imprègne le multivers. Dans la sphère, les sorts ne peuvent pas être lancés, les créatures invoquées disparaissent et même les objets magiques deviennent banals. Jusqu'à la fin du sort, la sphère se déplace avec vous, centrée sur vous.",
          "Les sorts et autres effets magiques, à l'exception de ceux créés par un artefact ou une divinité, sont supprimés dans la sphère et ne peuvent pas en faire saillie. Un emplacement dépensé pour lancer un sort supprimé est consommé. Tant qu'un effet est supprimé, il ne fonctionne pas, mais le temps qu'il passe supprimé compte dans sa durée.",
          "<strong>Effets ciblés.</strong> Les sorts et autres effets magiques, tels que le missile magique et le charme de personne, qui ciblent une créature ou un objet dans la sphère n'ont aucun effet sur cette cible.",
          "<strong>Zones de magie.</strong> La zone d'un autre sort ou effet magique, tel que boule de feu, ne peut pas s'étendre dans la sphère. Si la sphère chevauche une zone magique, la partie de la zone qui est couverte par la sphère est supprimée. Par exemple, les flammes créées par un mur de feu sont supprimées dans la sphère, créant un espace dans le mur si le chevauchement est suffisamment grand.",
          "<strong>Sorts.</strong> Tout sort actif ou autre effet magique sur une créature ou un objet dans la sphère est supprimé tant que la créature ou l'objet s'y trouve.",
          "<strong>Objets magiques.</strong> Les propriétés et pouvoirs des objets magiques sont supprimés dans la sphère. Par exemple, une épée longue, +1 dans la sphère fonctionne comme une épée longue non magique.",
          "Les propriétés et pouvoirs d'une arme magique sont supprimés si elle est utilisée contre une cible dans la sphère ou maniée par un attaquant dans la sphère. Si une arme magique ou une munition magique quitte complètement la sphère (par exemple, si vous tirez une flèche magique ou lancez une lance magique sur une cible en dehors de la sphère), la magie de l'objet cesse d'être supprimée dès qu'il sort.",
          "<strong>Voyage magique.</strong> La téléportation et le voyage planaire ne fonctionnent pas dans la sphère, que la sphère soit la destination ou le point de départ d'un tel voyage magique. Un portail vers un autre lieu, monde ou plan d'existence, ainsi qu'une ouverture vers un espace extradimensionnel tel que celui créé par le sort de tour de corde, se ferme temporairement lorsqu'ils se trouvent dans la sphère.",
          "<strong>Créatures et objets.</strong> Une créature ou un objet invoqué ou créé par magie disparaît temporairement de la sphère. Une telle créature réapparaît instantanément une fois que l'espace qu'elle occupait n'est plus dans la sphère.",
          "<strong>Dissiper la magie.</strong> Les sorts et les effets magiques tels que la Dissipation de la magie n'ont aucun effet sur la sphère. De même, les sphères créées par différents sorts de champ antimagique ne s'annulent pas mutuellement.",
        ],
      },
    ],
  },
};

export const ANTIPATHY_SYMPATHY: Spell = {
  name: SpellName.ANTIPATHY_SYMPATHY,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.HOUR },
  ritual: false,
  range: 60,
  area: { distance: 200, type: CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Either a lump of alum soaked in vinegar for the antipathy effect or a drop of honey for the sympathy effect",
      fr: "Soit un morceau d'alun trempé dans du vinaigre pour l'effet d'antipathie, soit une goutte de miel pour l'effet de sympathie",
    },
  },
  duration: { value: 10, unit: TimeUnit.DAY },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell attracts or repels creatures of your choice. You target something within range, either a Huge or smaller object or creature or an area that is no larger than a 200-foot cube. Then specify a kind of intelligent creature, such as red dragons, goblins, or vampires. You invest the target with an aura that either attracts or repels the specified creatures for the duration. Choose antipathy or sympathy as the aura's effect.",
          "<strong>Antipathy.</strong> The enchantment causes creatures of the kind you designated to feel an intense urge to leave the area and avoid the target. When such a creature can see the target or comes within 60 feet of it, the creature must succeed on a Wisdom saving throw or become frightened. The creature remains frightened while it can see the target or is within 60 feet of it. While frightened by the target, the creature must use its movement to move to the nearest safe spot from which it can't see the target. If the creature moves more than 60 feet from the target and can't see it, the creature is no longer frightened, but the creature becomes frightened again if it regains sight of the target or moves within 60 feet of it.",
          "<strong>Sympathy.</strong> The enchantment causes the specified creatures to feel an intense urge to approach the target while within 60 feet of it or able to see it. When such a creature can see the target or comes within 60 feet of it, the creature must succeed on a Wisdom saving throw or use its movement on each of its turns to enter the area or move within reach of the target. When the creature has done so, it can't willingly move away from the target.",
          "If the target damages or otherwise harms an affected creature, the affected creature can make a Wisdom saving throw to end the effect, as described below.",
          "<strong>Ending the Effect.</strong> If an affected creature ends its turn while not within 60 feet of the target or able to see it, the creature makes a Wisdom saving throw. On a successful save, the creature is no longer affected by the target and recognizes the feeling of repugnance or attraction as magical. In addition, a creature affected by the spell is allowed another Wisdom saving throw every 24 hours while the spell persists.",
          "A creature that successfully saves against this effect is immune to it for 1 minute, after which time it can be affected again.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort attire ou repousse les créatures de votre choix. Vous ciblez quelque chose à portée, soit un objet ou une créature de taille énorme ou plus petite, soit une zone qui ne dépasse pas un cube de 200 pieds. Ensuite, spécifiez un type de créature intelligente, comme des dragons rouges, des gobelins ou des vampires. Vous investissez la cible d'une aura qui attire ou repousse les créatures spécifiées pendant la durée. Choisissez l'antipathie ou la sympathie comme effet de l'aura.",
          "<strong>Antipathie.</strong> L'enchantement provoque chez les créatures du type que vous avez désigné une envie intense de quitter la zone et d'éviter la cible. Lorsqu'une telle créature peut voir la cible ou s'approche à moins de 60 pieds d'elle, la créature doit réussir un jet de sauvegarde de Sagesse ou être effrayée. La créature reste effrayée tant qu'elle peut voir la cible ou qu'elle se trouve à moins de 60 pieds d'elle. Tant qu'elle est effrayée par la cible, la créature doit utiliser son mouvement pour se déplacer vers l'endroit sûr le plus proche d'où elle ne peut pas voir la cible. Si la créature s'éloigne de plus de 60 pieds de la cible et ne peut pas la voir, la créature n'est plus effrayée, mais la créature redevient effrayée si elle retrouve la vue de la cible ou s'approche à moins de 60 pieds d'elle.",
          "<strong>Sympathie.</strong> L'enchantement fait ressentir aux créatures spécifiées un besoin intense d'approcher la cible alors qu'elles sont à moins de 60 pieds d'elle ou en mesure de la voir. Lorsqu'une telle créature peut voir la cible ou s'approche à moins de 60 pieds d'elle, la créature doit réussir un jet de sauvegarde de Sagesse ou utiliser son mouvement à chacun de ses tours pour entrer dans la zone ou se déplacer à portée de la cible. Lorsque la créature l'a fait, elle ne peut pas s'éloigner volontairement de la cible.",
          "Si la cible blesse ou nuit d'une autre manière à une créature affectée, la créature affectée peut effectuer un jet de sauvegarde de Sagesse pour mettre fin à l'effet, comme décrit ci-dessous.",
          "<strong>Fin de l'effet.</strong> Si une créature affectée termine son tour alors qu'elle n'est pas à moins de 60 pieds de la cible ou en mesure de la voir, la créature effectue un jet de sauvegarde de Sagesse. En cas de réussite, la créature n'est plus affectée par la cible et reconnaît le sentiment de répugnance ou d'attirance comme magique. De plus, une créature affectée par le sort a droit à un autre jet de sauvegarde de Sagesse toutes les 24 heures tant que le sort persiste.",
          "Une créature qui réussit son jet de sauvegarde contre cet effet y est immunisée pendant 1 minute, après quoi elle peut être à nouveau affectée.",
        ],
      },
    ],
  },
};

export const CLONE: Spell = {
  name: SpellName.CLONE,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.HOUR },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A diamond worth at least 1000GP that is to be cloned, which the spell consumes, and a vessel worth at least 2000GP that has a sealable lid and is large enough to hold the creature being cloned, such as a huge urn, coffin, mud- filled cyst in the ground, or crystal container filled with salt water",
      fr: "Un diamant d'une valeur d'au moins 1000GP qui doit être cloné, que le sort consomme, et un récipient d'une valeur d'au moins 2000GP qui a un couvercle scellable et est suffisamment grand pour contenir la créature clonée, comme une énorme urne, un cercueil, un kyste rempli de boue dans le sol ou un récipient en cristal rempli d'eau salée",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell grows an inert duplicate of a living creature as a safeguard against death. This clone forms inside the vessel used in the spell’s casting and grows to full size and maturity after 120 days; you can also choose to have the clone be a younger version of the same creature. It remains inert and endures indefinitely, as long as its vessel remains undisturbed.",
          "At any time after the clone matures, if the original creature dies, its soul transfers to the clone, provided that the soul is free and willing to return. The clone is physically identical to the original and has the same personality, memories, and abilities, but none of the original's equipment. The original creature's physical remains, if they still exist, become inert and can't thereafter be restored to life, since the creature's soul is elsewhere.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort attire ou repousse les créatures de votre choix. Vous ciblez quelque chose à portée, soit un objet ou une créature de taille énorme ou plus petite, soit une zone qui ne dépasse pas un cube de 200 pieds. Ensuite, spécifiez un type de créature intelligente, comme des dragons rouges, des gobelins ou des vampires. Vous investissez la cible d'une aura qui attire ou repousse les créatures spécifiées pendant la durée. Choisissez l'antipathie ou la sympathie comme effet de l'aura.",
          "<strong>Antipathie.</strong> L'enchantement provoque chez les créatures du type que vous avez désigné une envie intense de quitter la zone et d'éviter la cible. Lorsqu'une telle créature peut voir la cible ou s'approche à moins de 60 pieds d'elle, la créature doit réussir un jet de sauvegarde de Sagesse ou être effrayée. La créature reste effrayée tant qu'elle peut voir la cible ou qu'elle se trouve à moins de 60 pieds d'elle. Tant qu'elle est effrayée par la cible, la créature doit utiliser son mouvement pour se déplacer vers l'endroit sûr le plus proche d'où elle ne peut pas voir la cible. Si la créature s'éloigne de plus de 60 pieds de la cible et ne peut pas la voir, la créature n'est plus effrayée, mais la créature redevient effrayée si elle retrouve la vue de la cible ou s'approche à moins de 60 pieds d'elle.",
          "<strong>Sympathie.</strong> L'enchantement fait ressentir aux créatures spécifiées un besoin intense d'approcher la cible alors qu'elles sont à moins de 60 pieds d'elle ou en mesure de la voir. Lorsqu'une telle créature peut voir la cible ou s'approche à moins de 60 pieds d'elle, la créature doit réussir un jet de sauvegarde de Sagesse ou utiliser son mouvement à chacun de ses tours pour entrer dans la zone ou se déplacer à portée de la cible. Lorsque la créature l'a fait, elle ne peut pas s'éloigner volontairement de la cible.",
          "Si la cible blesse ou nuit d'une autre manière à une créature affectée, la créature affectée peut effectuer un jet de sauvegarde de Sagesse pour mettre fin à l'effet, comme décrit ci-dessous.",
          "<strong>Fin de l'effet.</strong> Si une créature affectée termine son tour alors qu'elle n'est pas à moins de 60 pieds de la cible ou en mesure de la voir, la créature effectue un jet de sauvegarde de Sagesse. En cas de réussite, la créature n'est plus affectée par la cible et reconnaît le sentiment de répugnance ou d'attirance comme magique. De plus, une créature affectée par le sort a droit à un autre jet de sauvegarde de Sagesse toutes les 24 heures tant que le sort persiste.",
          "Une créature qui réussit son jet de sauvegarde contre cet effet y est immunisée pendant 1 minute, après quoi elle peut être à nouveau affectée.",
        ],
      },
    ],
  },
};

export const CONTROL_WEATHER: Spell = {
  name: SpellName.CONTROL_WEATHER,
  level: 8,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -1,
  area: { distance: 26400, type: SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Burning incense and bits of earth and wood mixed in water",
      fr: "Brûler de l'encens et des morceaux de terre et de bois mélangés à de l'eau",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You take control of the weather within 5 miles of you for the duration. You must be outdoors to cast this spell. Moving to a place where you don’t have a clear path to the sky ends the spell early.",
          "When you cast the spell, you change the current weather conditions, which are determined by the DM based on the climate and season. You can change precipitation, temperature, and wind. It takes 1d4 × 10 minutes for the new conditions to take effect. Once they do so, you can change the conditions again. When the spell ends, the weather gradually returns to normal.",
          "When you change the weather conditions, find a current condition on the following tables and change its stage by one, up or down. When changing the wind, you can change its direction.",
        ],
      },
      {
        title: "Precipitation",
        content: [
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Stage</th><th className='py-3 px-5 border border-b-slate-300'>Condition</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1</td><td className='py-1 px-5 text-center border border-b-slate-300'>Clear</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>2</td><td className='py-1 px-5 text-center border border-b-slate-300'>Light clouds</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>3</td><td className='py-1 px-5 text-center border border-b-slate-300'>Overcast or ground fog</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>4</td><td className='py-1 px-5 text-center border border-b-slate-300'>Rain, hail, or snow</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>5</td><td className='py-1 px-5 text-center border border-b-slate-300'>Torrential rain, driving hail, or blizzard</td></tr></tbody></table></div>",
        ],
      },
      {
        title: "Temperature",
        content: [
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Stage</th><th className='py-3 px-5 border border-b-slate-300'>Condition</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1</td><td className='py-1 px-5 text-center border border-b-slate-300'>Unbearable heat</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>2</td><td className='py-1 px-5 text-center border border-b-slate-300'>Hot</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>3</td><td className='py-1 px-5 text-center border border-b-slate-300'>Warm</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>4</td><td className='py-1 px-5 text-center border border-b-slate-300'>Cool</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>5</td><td className='py-1 px-5 text-center border border-b-slate-300'>Cold</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>6</td><td className='py-1 px-5 text-center border border-b-slate-300'>Arctic cold</td></tr></tbody></table></div>",
        ],
      },
      {
        title: "Wind",
        content: [
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Stage</th><th className='py-3 px-5 border border-b-slate-300'>Condition</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1</td><td className='py-1 px-5 text-center border border-b-slate-300'>Calm</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>2</td><td className='py-1 px-5 text-center border border-b-slate-300'>Moderate wind</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>3</td><td className='py-1 px-5 text-center border border-b-slate-300'>Strong wind</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>4</td><td className='py-1 px-5 text-center border border-b-slate-300'>Gale</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>5</td><td className='py-1 px-5 text-center border border-b-slate-300'>Storm</td></tr></tbody></table></div>",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous prenez le contrôle de la météo dans un rayon de 5 miles autour de vous pendant toute la durée du sort. Vous devez être à l'extérieur pour lancer ce sort. Se déplacer vers un endroit où vous n'avez pas de chemin dégagé vers le ciel met fin au sort plus tôt que prévu.",
          "Lorsque vous lancez le sort, vous modifiez les conditions météorologiques actuelles, qui sont déterminées par le DM en fonction du climat et de la saison. Vous pouvez modifier les précipitations, la température et le vent. Il faut 1d4 × 10 minutes pour que les nouvelles conditions prennent effet. Une fois qu'elles le font, vous pouvez à nouveau modifier les conditions. Lorsque le sort se termine, la météo revient progressivement à la normale.",
          "Lorsque vous modifiez les conditions météorologiques, recherchez une condition actuelle dans les tables suivantes et modifiez son stade d'un niveau, vers le haut ou vers le bas. Lorsque vous changez le vent, vous pouvez changer sa direction.",
        ],
      },
      {
        title: "Précipitation",
        content: [
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Étape</th><th className='py-3 px-5 border border-b-slate-300'>Condition</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1</td><td className='py-1 px-5 text-center border border-b-slate-300'>Effacer</td></tr><tr><td className='py-1 px-5 text-center border 2</td><td className='py-1 px-5 text-center border border-b-slate-300'>Nuages ​​légers</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>3</td><td className='py-1 px-5 text-center border border-b-slate-300'>Ciel couvert ou brouillard au sol</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>4</td><td className='py-1 px-5 text-center border border-b-slate-300'>Pluie, grêle ou neige</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>5</td><td className='py-1 px-5 text-center border border-b-slate-300'>Pluie torrentielle, grêle ou blizzard</td></tr></tbody></table></div>",
        ],
      },
      {
        title: "Température",
        content: [
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Étape</th><th className='py-3 px-5 border border-b-slate-300'>État</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1</td><td className='py-1 px-5 text-center border border-b-slate-300'>Chaleur insupportable</td></tr><tr><td className='py-1 px-5 text-center border 2</td><td className='py-1 px-5 text-center border border-b-slate-300'>Chaud</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>3</td><td className='py-1 px-5 text-center border border-b-slate-300'>Chaud</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>4</td><td className='py-1 px-5 text-center border border-b-slate-300'>Froid</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>5</td><td Froid</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>6</td><td className='py-1 px-5 text-center border border-b-slate-300'>Froid arctique</td></tr></tbody></table></div>",
        ],
      },
      {
        title: "Vent",
        content: [
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Étape</th><th className='py-3 px-5 border border-b-slate-300'>État</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1</td><td className='py-1 px-5 text-center border border-b-slate-300'>Calme</td></tr><tr><td className='py-1 px-5 text-center border 2</td><td className='py-1 px-5 text-center border border-b-slate-300'>Vent modéré</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>3</td><td className='py-1 px-5 text-center border border-b-slate-300'>Vent fort</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>4</td><td className='py-1 px-5 text-center border border-b-slate-300'>Coup de vent</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>5</td><td Tempête</td></tr></tbody></table></div>",
        ],
      },
    ],
  },
};

export const DEMIPLANE: Spell = {
  name: SpellName.DEMIPLANE,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a shadowy door on a flat solid surface that you can see within range. The door is large enough to allow Medium creatures to pass through unhindered. When opened, the door leads to a demiplane that appears to be an empty room 30 feet in each dimension, made of wood or stone. When the spell ends, the door disappears, and any creatures or objects inside the demiplane remain trapped there, as the door also disappears from the other side.",
          "Each time you cast this spell, you can create a new demiplane, or have the shadowy door connect to a demiplane you created with a previous casting of this spell. Additionally, if you know the nature and contents of a demiplane created by a casting of this spell by another creature, you can have the shadowy door connect to its demiplane instead.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une porte d'ombre sur une surface solide et plane que vous pouvez voir à portée. La porte est suffisamment grande pour permettre aux créatures de taille moyenne de passer sans encombre. Lorsqu'elle est ouverte, la porte mène à un demi-plan qui semble être une pièce vide de 30 pieds de côté, faite de bois ou de pierre. Lorsque le sort se termine, la porte disparaît et toutes les créatures ou objets à l'intérieur du demi-plan y restent piégés, car la porte disparaît également de l'autre côté.",
          "Chaque fois que vous lancez ce sort, vous pouvez créer un nouveau demi-plan, ou faire en sorte que la porte d'ombre se connecte à un demi-plan que vous avez créé avec un précédent lancement de ce sort. De plus, si vous connaissez la nature et le contenu d'un demi-plan créé par un lancement de ce sort par une autre créature, vous pouvez faire en sorte que la porte d'ombre se connecte à son demi-plan à la place.",
        ],
      },
    ],
  },
};

export const DOMINATE_MONSTER: Spell = {
  name: SpellName.DOMINATE_MONSTER,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You attempt to beguile a creature that you can see within range. It must succeed on a Wisdom saving throw or be charmed by you for the duration. If you or creatures that are friendly to you are fighting it, it has advantage on the saving throw.",
          `While the creature is charmed, you have a telepathic link with it as long as the two of you are on the same plane of existence. You can use this telepathic link to issue commands to the creature while you are conscious (no action required), which it does its best to obey. You can specify a simple and general course of action, such as "Attack that creature," "Run over there," or "Fetch that object." If the creature completes the order and doesn't receive further direction from you, it defends and preserves itself to the best of its ability.`,
          "You can use your action to take total and precise control of the target. Until the end of your next turn, the creature takes only the actions you choose, and doesn't do anything that you don't allow it to do. During this time, you can also cause the creature to use a reaction, but this requires you to use your own reaction as well.",
          "Each time the target takes damage, it makes a new Wisdom saving throw against the spell. If the saving throw succeeds, the spell ends.",
          "<strong>At Higher Levels.</strong> When you cast this spell with a 9th-level spell slot, the duration is concentration, up to 8 hours.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous tentez de séduire une créature que vous pouvez voir à portée. Elle doit réussir un jet de sauvegarde de Sagesse ou être charmée par vous pendant la durée du sort. Si vous ou des créatures qui vous sont amies la combattez, elle a l'avantage sur le jet de sauvegarde. ",
          "Tant que la créature est charmée, vous avez un lien télépathique avec elle tant que vous êtes tous les deux sur le même plan d'existence. Vous pouvez utiliser ce lien télépathique pour donner des ordres à la créature pendant que vous êtes conscient (aucune action requise), auxquels elle fait de son mieux pour obéir. Vous pouvez spécifier une ligne de conduite simple et générale, telle que « Attaquer cette créature », « Courir là-bas » ou « Récupérer cet objet ». Si la créature exécute l'ordre et ne reçoit pas d'autres instructions de votre part, elle se défend et se préserve du mieux qu'elle peut.",
          "Vous pouvez utiliser votre action pour prendre le contrôle total et précis de la cible. Jusqu'à la fin de votre prochain tour, la créature n'entreprend que les actions que vous choisissez et ne fait rien que vous ne lui permettez pas de faire. Pendant ce temps, vous pouvez également faire en sorte que la créature utilise une réaction, mais cela nécessite que vous utilisiez également votre propre réaction.",
          "Chaque fois que la cible subit des dégâts, elle effectue un nouveau jet de sauvegarde de Sagesse contre le sort. Si le jet de sauvegarde réussit, le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort avec un emplacement de sort de niveau 9, la durée est la concentration, jusqu'à 8 heures.",
        ],
      },
    ],
  },
};

export const EARTHQUAKE: Spell = {
  name: SpellName.EARTHQUAKE,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 500,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of dirt, a piece of rock, and a lump of clay",
      fr: "Une pincée de terre, un morceau de roche et un morceau d'argile",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.SORCERER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a seismic disturbance at a point on the ground that you can see within range. For the duration, an intense tremor rips through the ground in a 100-foot-radius circle centered on that point and shakes creatures and structures in contact with the ground in that area.",
          "The ground in the area becomes difficult terrain. Each creature on the ground that is concentrating must make a Constitution saving throw. On a failed save, the creature's concentration is broken.",
          "When you cast this spell and at the end of each turn you spend concentrating on it, each creature on the ground in the area must make a Dexterity saving throw. On a failed save, the creature is knocked prone.",
          "This spell can have additional effects depending on the terrain in the area, as determined by the DM.",
          "<strong>Fissures.</strong> Fissures open throughout the spell's area at the start of your next turn after you cast the spell. A total of 1d6 such fissures open in locations chosen by the DM. Each is 1d10 × 10 feet deep, 10 feet wide, and extends from one edge of the spell's area to the opposite side. A creature standing on a spot where a fissure opens must succeed on a Dexterity saving throw or fall in. A creature that successfully saves moves with the fissure's edge as it opens.",
          "A fissure that opens beneath a structure causes it to automatically collapse (see below).",
          "<strong>Structures.</strong> The tremor deals 50 bludgeoning damage to any structure in contact with the ground in the area when you cast the spell and at the start of each of your turns until the spell ends. If a structure drops to 0 hit points, it collapses and potentially damages nearby creatures. A creature within half the distance of a structure's height must make a Dexterity saving throw. On a failed save, the creature takes 5d6 bludgeoning damage, is knocked prone, and is buried in the rubble, requiring a DC 20 Strength (Athletics) check as an action to escape. The DM can adjust the DC higher or lower, depending on the nature of the rubble. On a successful save, the creature takes half as much damage and doesn't fall prone or become buried.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une perturbation sismique à un point du sol que vous pouvez voir à portée. Pendant la durée du sort, une secousse intense déchire le sol dans un cercle de 100 pieds de rayon centré sur ce point et secoue les créatures et les structures en contact avec le sol dans cette zone.",
          "Le sol de la zone devient un terrain difficile. Chaque créature au sol qui se concentre doit effectuer un jet de sauvegarde de Constitution. En cas d'échec, la concentration de la créature est rompue.",
          "Lorsque vous lancez ce sort et à la fin de chaque tour que vous passez à vous concentrer sur lui, chaque créature au sol dans la zone doit effectuer un jet de sauvegarde de Dextérité. En cas d'échec, la créature est mise à terre.",
          "Ce sort peut avoir des effets supplémentaires en fonction du terrain de la zone, comme déterminé par le DM.",
          "<strong>Fissures.</strong> Des fissures s'ouvrent dans toute la zone du sort au début de votre prochain tour après avoir lancé le sort. Un total de 1d6 fissures de ce type s'ouvrent à des endroits choisis par le DM. Chacune mesure 1d10 × 10 pieds de profondeur, 10 pieds de largeur et s'étend d'un bord de la zone d'effet du sort au côté opposé. Une créature se tenant à l'endroit où une fissure s'ouvre doit réussir un jet de sauvegarde de Dextérité ou tomber dedans. Une créature qui réussit son jet de sauvegarde se déplace avec le bord de la fissure lorsqu'elle s'ouvre.",
          "Une fissure qui s'ouvre sous une structure provoque son effondrement automatique (voir ci-dessous).",
          "<strong>Structures.</strong> Le tremblement inflige 50 dégâts contondants à toute structure en contact avec le sol dans la zone lorsque vous lancez le sort et au début de chacun de vos tours jusqu'à la fin du sort. Si une structure tombe à 0 point de vie, elle s'effondre et peut blesser les créatures proches. Une créature à moins de la moitié de la hauteur d'une structure doit effectuer un jet de sauvegarde de Dextérité. En cas d'échec, la créature subit 5d6 dégâts contondants, est mise à terre et enterrée sous les décombres, ce qui nécessite un test de Force (Athlétisme) DC 20 en tant qu'action pour s'échapper. Le DM peut ajuster le DC à la hausse ou à la baisse, selon la nature des décombres. En cas de réussite, la créature subit la moitié des dégâts et ne tombe pas à terre ou n'est pas enterrée.",
        ],
      },
    ],
  },
};

export const FEEBLEMIND: Spell = {
  name: SpellName.FEEBLEMIND,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A handful of clay, crystal, glass, or mineral spheres",
      fr: "Une poignée de sphères d'argile, de cristal, de verre ou de minéraux",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.INTELLIGENCE,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.DRUID,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You blast the mind of a creature that you can see within range, attempting to shatter its intellect and personality. The target takes 4d6 psychic damage and must make an Intelligence saving throw.",
          "On a failed save, the creature's Intelligence and Charisma scores become 1. The creature can't cast spells, activate magic items, understand language, or communicate in any intelligible way. The creature can, however, identify its friends, follow them, and even protect them.",
          "At the end of every 30 days, the creature can repeat its saving throw against this spell. If it succeeds on its saving throw, the spell ends.",
          "The spell can also be ended by greater restoration, heal, or wish.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous faites exploser l'esprit d'une créature que vous pouvez voir à portée, en essayant de briser son intellect et sa personnalité. La cible subit 4d6 dégâts psychiques et doit faire un jet de sauvegarde d'Intelligence.",
          "En cas d'échec, les scores d'Intelligence et de Charisme de la créature deviennent 1. La créature ne peut pas lancer de sorts, activer d'objets magiques, comprendre le langage ou communiquer de manière intelligible. La créature peut cependant identifier ses amis, les suivre et même les protéger.",
          "A la fin de chaque 30 jours, la créature peut répéter son jet de sauvegarde contre ce sort. Si elle réussit son jet de sauvegarde, le sort prend fin.",
          "Le sort peut également être terminé par un sort de Restauration supérieure, Soin ou Souhait.",
        ],
      },
    ],
  },
};

export const GLIBNESS: Spell = {
  name: SpellName.GLIBNESS,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WARLOCK],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Until the spell ends, when you make a Charisma check, you can replace the number you roll with a 15. Additionally, no matter what you say, magic that would determine if you are telling the truth indicates that you are being truthful.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Jusqu'à la fin du sort, lorsque vous faites un test de Charisme, vous pouvez remplacer le nombre obtenu par un 15. De plus, peu importe ce que vous dites, la magie qui déterminerait si vous dites la vérité indique que vous êtes honnête.",
        ],
      },
    ],
  },
};

export const HOLY_AURA: Spell = {
  name: SpellName.HOLY_AURA,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 30, type: SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A tiny reliquary worth at least 1000GP containing a sacred relic, such as a scrap of cloth from a saint's robe or a piece of parchment from a religious text",
      fr: "Un petit reliquaire valant au moins 1000GP contenant une relique sacrée, comme un morceau de tissu de la robe d'un saint ou un morceau de parchemin d'un texte religieux",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Divine light washes out from you and coalesces in a soft radiance in a 30-foot radius around you. Creatures of your choice in that radius when you cast this spell shed dim light in a 5-foot radius and have advantage on all saving throws, and other creatures have disadvantage on attack rolls against them until the spell ends. In addition, when a fiend or an undead hits an affected creature with a melee attack, the aura flashes with brilliant light. The attacker must succeed on a Constitution saving throw or be blinded until the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une lumière divine se dégage de vous et se fond dans un doux rayonnement dans un rayon de 30 pieds autour de vous. Les créatures de votre choix dans ce rayon lorsque vous lancez ce sort projettent une faible lumière dans un rayon de 5 pieds et ont un avantage à tous les jets de sauvegarde, et les autres créatures ont un désavantage aux jets d'attaque contre elles jusqu'à la fin du sort. De plus, lorsqu'un démon ou un mort-vivant frappe une créature affectée avec une attaque au corps à corps, l'aura scintille d'une lumière brillante. L'attaquant doit réussir un jet de sauvegarde de Constitution ou être aveuglé jusqu'à la fin du sort.",
        ],
      },
    ],
  },
};

export const INCENDIARY_CLOUD: Spell = {
  name: SpellName.INCENDIARY_CLOUD,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  area: { distance: 20, type: SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A swirling cloud of smoke shot through with white-hot embers appears in a 20-foot-radius sphere centered on a point within range. The cloud spreads around corners and is heavily obscured. It lasts for the duration or until a wind of moderate or greater speed (at least 10 miles per hour) disperses it.",
          "When the cloud appears, each creature in it must make a Dexterity saving throw. A creature takes 10d8 fire damage on a failed save, or half as much damage on a successful one. A creature must also make this saving throw when it enters the spell's area for the first time on a turn or ends its turn there.",
          "The cloud moves 10 feet directly away from you in a direction that you choose at the start of each of your turns.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un nuage de fumée tourbillonnant traversé de braises blanches apparaît dans une sphère de 20 pieds de rayon centrée sur un point à portée. Le nuage se propage dans les coins et est fortement obscurci. Il dure pendant toute la durée du sort ou jusqu'à ce qu'un vent de vitesse modérée ou supérieure (au moins 10 miles/h) le disperse.",
          "Lorsque le nuage apparaît, chaque créature à l'intérieur doit effectuer un jet de sauvegarde de Dextérité. Une créature subit 10d8 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Une créature doit également effectuer ce jet de sauvegarde lorsqu'elle entre dans la zone du sort pour la première fois au cours d'un tour ou y termine son tour.",
          "Le nuage s'éloigne de 10 pieds directement de vous dans une direction que vous choisissez au début de chacun de vos tours.",
        ],
      },
    ],
  },
};

export const MAZE: Spell = {
  name: SpellName.MAZE,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You banish a creature that you can see within range into a labyrinthine demiplane. The target remains there for the duration or until it escapes the maze.",
          "The target can use its action to attempt to escape. When it does so, it makes a DC 20 Intelligence check. If it succeeds, it escapes, and the spell ends (a minotaur or goristro demon automatically succeeds).",
          "When the spell ends, the target reappears in the space it left or, if that space is occupied, in the nearest unoccupied space.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous bannissez une créature que vous pouvez voir à portée dans un demi-plan labyrinthique. La cible y reste pendant toute la durée du sort ou jusqu'à ce qu'elle s'échappe du labyrinthe.",
          "La cible peut utiliser son action pour tenter de s'échapper. Lorsqu'elle le fait, elle fait un test d'Intelligence DC 20. Si elle réussit, elle s'échappe et le sort prend fin (un minotaure ou un démon goristro réussit automatiquement).",
          "Lorsque le sort prend fin, la cible réapparaît dans l'espace qu'elle a quitté ou, si cet espace est occupé, dans l'espace inoccupé le plus proche.",
        ],
      },
    ],
  },
};

export const MIND_BLANK: Spell = {
  name: SpellName.MIND_BLANK,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Until the spell ends, one willing creature you touch is immune to psychic damage, any effect that would sense its emotions or read its thoughts, divination spells, and the charmed condition. The spell even foils wish spells and spells or effects of similar power used to affect the target's mind or to gain information about the target.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Jusqu'à la fin du sort, une créature consentante que vous touchez est immunisée contre les dégâts psychiques, tout effet qui pourrait ressentir ses émotions ou lire ses pensées, les sorts de divination et l'état charmé. Le sort déjoue même les sorts de souhait et les sorts ou effets de puissance similaire utilisés pour affecter l'esprit de la cible ou pour obtenir des informations sur elle.",
        ],
      },
    ],
  },
};

export const POWER_WORD_STUN: Spell = {
  name: SpellName.POWER_WORD_STUN,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: ENCHANTMENT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You speak a word of power that can overwhelm the mind of one creature you can see within range, leaving it dumbfounded. If the target has 150 hit points or fewer, it is stunned. Otherwise, the spell has no effect.",
          "The stunned target must make a Constitution saving throw at the end of each of its turns. On a successful save, this stunning effect ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous prononcez un mot puissant qui peut submerger l'esprit d'une créature que vous pouvez voir à portée, la laissant abasourdie. Si la cible a 150 points de vie ou moins, elle est étourdie. Sinon, le sort n'a aucun effet.",
          "La cible étourdie doit effectuer un jet de sauvegarde de Constitution à la fin de chacun de ses tours. En cas de sauvegarde réussie, cet effet d'étourdissement prend fin.",
        ],
      },
    ],
  },
};

export const SUNBURST: Spell = {
  name: SpellName.SUNBURST,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  area: { distance: 60, type: SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Fire and a piece of sunstone",
      fr: "Du feu et un morceau de pierre solaire",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Brilliant sunlight flashes in a 60-foot radius centered on a point you choose within range. Each creature in that light must make a Constitution saving throw. On a failed save, a creature takes 12d6 radiant damage and is blinded for 1 minute. On a successful save, it takes half as much damage and isn't blinded by this spell. Undead and oozes have disadvantage on this saving throw.",
          "A creature blinded by this spell makes another Constitution saving throw at the end of each of its turns. On a successful save, it is no longer blinded.",
          "This spell dispels any darkness in its area that was created by a spell.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un rayon de soleil brillant jaillit dans un rayon de 60 pieds centré sur un point que vous choisissez à portée. Chaque créature dans cette lumière doit effectuer un jet de sauvegarde de Constitution. En cas d'échec, une créature subit 12d6 dégâts radiants et est aveuglée pendant 1 minute. En cas de réussite, elle subit la moitié de ces dégâts et n'est pas aveuglée par ce sort. Les morts-vivants et les limons ont un désavantage sur ce jet de sauvegarde.",
          "Une créature aveuglée par ce sort effectue un autre jet de sauvegarde de Constitution à la fin de chacun de ses tours. En cas de réussite, elle n'est plus aveuglée.",
          "Ce sort dissipe toute obscurité dans sa zone qui a été créée par un sort.",
        ],
      },
    ],
  },
};

export const TELEPATHY: Spell = {
  name: SpellName.TELEPATHY,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -3,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pair of linked silver rings",
      fr: "Une paire d'anneaux en argent liés",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a telepathic link between yourself and a willing creature with which you are familiar. The creature can be anywhere on the same plane of existence as you. The spell ends if you or the target are no longer on the same plane.",
          "Until the spell ends, you and the target can instantaneously share words, images, sounds and other sensory messages with one another through the link, and the target recognizes you as the creature it is communicating with. The spell enables a creature with an Intelligence score of at least 1 to understand the meaning of your words and take in the scope of any sensory messages you send to it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez un lien télépathique entre vous et une créature consentante que vous connaissez bien. La créature peut se trouver n'importe où sur le même plan d'existence que vous. Le sort prend fin si vous ou la cible n'êtes plus sur le même plan.",
          "Jusqu'à la fin du sort, vous et la cible pouvez instantanément partager des mots, des images, des sons et d'autres messages sensoriels grâce au lien, et la cible vous reconnaît comme la créature avec laquelle elle communique. Le sort permet à une créature avec un score d'Intelligence d'au moins 1 de comprendre le sens de vos mots et de saisir la portée de tous les messages sensoriels que vous lui envoyez.",
        ],
      },
    ],
  },
};

export const TSUNAMI: Spell = {
  name: SpellName.TSUNAMI,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -2,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 6, unit: TimeUnit.ROUND },
  concentration: true,
  school: CONJURATION,
  save: Ability.STRENGTH,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A wall of water springs into existence at a point you choose within range. You can make the wall up to 300 feet long, 300 feet high, and 50 feet thick. The wall lasts for the duration.",
          "When the wall appears, each creature within its area must make a Strength saving throw. On a failed save, a creature takes 6d10 bludgeoning damage, or half as much damage on a successful save.",
          "At the start of each of your turns after the wall appears, the wall, along with any creatures in it, moves 50 feet away from you. Any Huge or smaller creature inside the wall or whose space the wall enters when it moves must succeed on a Strength saving throw or take 5d10 bludgeoning damage. A creature can take theis damage only once per round. At the end of the turn, the wall's height is reduced by 50 feet, and the damage creatures take from the the spell on subsequent rounds is reduced by 1d10. When the wall reaches 0 feet in height, the spell ends.",
          "A creature caught in the wall can move by swimming. Because of the force of the wave, though, the creature must make a successful Strength (Athletics) check against your spell save DC in order to move at all. If it fails the check, it can't move. A creature that moves out of the area falls to the ground.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un mur d'eau surgit à un endroit que vous choisissez dans la portée. Vous pouvez construire un mur jusqu'à 300 pieds de long, 300 pieds de haut et 50 pieds d'épaisseur. Le mur dure pendant toute la durée.",
          "Lorsque le mur apparaît, chaque créature dans sa zone doit faire un jet de sauvegarde de Force. En cas d'échec, une créature subit 6d10 dégâts contondants, ou la moitié de ces dégâts en cas de réussite.",
          "Au début de chacun de vos tours après l'apparition du mur, le mur, ainsi que toutes les créatures à l'intérieur, s'éloignent de vous de 50 pieds. Toute créature de taille énorme ou plus petite à l'intérieur du mur ou dans l'espace duquel le mur entre lorsqu'il se déplace doit réussir un jet de sauvegarde de Force ou subir 5d10 dégâts contondants. Une créature ne peut subir ces dégâts qu'une fois par round. À la fin du tour, la hauteur du mur est réduite de 50 pieds, et les dégâts que les créatures subissent du sort lors des rounds suivants sont réduits de 1d10. Lorsque le mur atteint 0 pied de hauteur, le sort s'arrête",
          "Une créature prise dans le mur peut se déplacer en nageant. Cependant, en raison de la force de la vague, la créature doit réussir un test de Force (Athlétisme) contre le DC de sauvegarde de votre sort pour pouvoir se déplacer. Si elle échoue au test, elle ne peut pas bouger. Une créature qui sort de la zone tombe au sol.",
        ],
      },
    ],
  },
};

export const EIGTH_LEVEL_SPELLS_2014: Spell[] = [
  ANIMAL_SHAPES,
  ANTIMAGIC_FIELD,
  ANTIPATHY_SYMPATHY,
  CLONE,
  CONTROL_WEATHER,
  DEMIPLANE,
  DOMINATE_MONSTER,
  EARTHQUAKE,
  FEEBLEMIND,
  GLIBNESS,
  HOLY_AURA,
  INCENDIARY_CLOUD,
  MAZE,
  MIND_BLANK,
  POWER_WORD_STUN,
  SUNBURST,
  TELEPATHY,
  TSUNAMI,
];
