import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { SkillName } from "~dtos/enums/skill-name";
import {
  createDescriptionTable,
  createUnorderedListDescription,
} from "~dtos/utils/descriptionsUtils";
import { ActionTextFr } from "../../ActionTextFr";
import { AbilityTextFr } from "../../Character/AbilityTextFr";
import { CharacterClassTextFr } from "../../Character/CharacterClassTextFr";
import { ClassFeatureTextFr } from "../../Character/CharacterFeatureTextFr";
import { CharacterSubClassTextFr } from "../../Character/CharacterSubClassTextFr";
import { DamageTypeTextFr } from "../../Character/DamageTypeTextFr";
import { FeatTextFr } from "../../Character/FeatTextFr";
import { LanguageTextFr } from "../../Character/LanguageTextFr";
import { SkillsTextFr } from "../../Character/SkillsTextFr";
import { FormsTextFr } from "../../FormsTextFr";
import { AbilityScoreSummaryTextFr } from "../AbilityScores/AbilityScoreSummaryTextFr";
import { ArmorCategoryTextFr } from "../Equipment/ArmorCategoryTextFr";
import { ArmorTextFr } from "../Equipment/ArmorTextFr";
import { EquipmentNameTextFr } from "../Equipment/EquipmentNameTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";
import { SpeciesFeatureNameTextFr } from "../Species/SpeciesFeatureNameTextFr";
import { ConditionTextFr } from "./ConditionTextFr";
import { DefenseTypeTextFr } from "./DefenseTypeTextFr";
import { ProficiencyLevelTextFr } from "./ProficiencyLevelTextFr";
import { SightTypeTextFr } from "./SightTypeTextFr";
import { SpeedTypeTextFr } from "./SpeedTypeTextFr";

const customizationTitle = "Personnaliser";
const equipmentNames = {
  ...EquipmentNameTextFr,
  ...ArmorCategoryTextFr,
  ...WeaponsTextFr,
  ...ToolsTextFr,
};
const sourcePlaceholder = "Notes de la source...";

export const CharacterSheetTextFr: CharacterSheetText = {
  hitPoints: {
    dead: "Mort",
    hitPoints: "Points de vie",
    heal: "Soigner",
    damage: "Endommager",
    current: "Courant",
    temporary: "Temp",
    max: "Max",
    deathSaves: "Sauvegardes de mort",
    success: "Succès",
    failure: "Échec",
    hitPointsManagement: "Gestion des PVs",
    maxHpModifier: "Modificateur de PV max",
    overrideMaxHp: "Remplacer les PVs max",
    healing: "Soins",
    newHp: "Nouveaux PV",
    newTemp: "Nouveaux Temp",
    applyChanges: "Appliquer",
    cancel: ActionTextFr.cancel,
    restoreLife: "Restaurer la vie",
    restoreLifeWithFullHP: "Restaurer la vie avec PV max",
    restoreLifeWith1HP: "Restaurer la vie avec 1 PV",
    deathSavingThrowsRules: {
      title: "Règles des jets de sauvegarde de mort",
      description:
        "<em>Un personnage doit effectuer un jet de sauvegarde de mort (appelé aussi un save de mort) s'il commence son tour avec 0 point de vie.</em>",
      whenToRoll:
        "Lorsque vous commencez votre tour avec 0 point de vie, vous devez effectuer un jet de sauvegarde de mort pour déterminer si vous vous approchez de la mort ou si vous tenez bon. Contrairement aux autres jets de sauvegarde, celui-ci n'est pas lié à un score d'aptitude. Vous êtes maintenant dans les mains du destin.",
      successesAndFailures:
        "<strong><em>Three Successes/Failures.</em> </strong> Roll 1d20. If the roll is 10 or higher, you succeed. Otherwise, you fail. A success or failure has no effect by itself. On your third success, you become Stable. On your third failure, you die.",
      countingSuccessesAndFailures:
        "<strong><em>Comptage des succès et des échecs.</em></strong> Les succès et les échecs n'ont pas besoin d'être consécutifs ; gardez une trace des deux jusqu'à ce que vous ayez collecté trois du même type. Le nombre de chaque type est réinitialisé à zéro lorsque vous récupérez des points de vie ou que vous devenez stable.",
      rolling1Or20:
        "<strong><em>Lancer un 1 ou un 20.</em></strong> Lorsque vous obtenez un 1 sur le d20 pour un jet de sauvegarde de mort, vous subissez deux échecs. Si vous obtenez un 20 sur le d20, vous récupérez 1 point de vie.",
      damageAt0HitPoints:
        "<strong><em>Domages à 0 points de vie.</em></strong> Si vous subissez des dégâts pendant que vous avez 0 point de vie, vous subissez un échec de jet de sauvegarde de mort. Si les dégâts proviennent d'un coup critique, vous subissez deux échecs à la place. Si les dégâts sont égaux ou supérieurs à votre maximum de points de vie, vous mourrez.",
    },
  },
  proficiencyBonus: {
    topLine: "Bonus",
    bottomLine: "de maîtrise",
    slideover: {
      title: "Bonus de maîtrise",
      characterBonus:
        "Les personnages ont un bonus de maîtrise déterminé par leur niveau. L'échelle de ce bonus est déterminée par la table suivante :",
      scalingTable: createDescriptionTable(
        ["Niveau du personnage", "Bonus de maîtrise"],
        [
          ["1-4", "+2"],
          ["5-8", "+3"],
          ["9-12", "+4"],
          ["13-16", "+5"],
          ["17-20", "+6"],
        ],
      ),
      monsterBonus:
        "Les monstres ont également ce bonus, qui est incorporé dans leurs blocs de statistiques. Le bonus est utilisé dans les règles concernant les tests d'aptitude, les jets de sauvegarde et les jets d'attaque.",
      usesLimit:
        "Votre bonus de maîtrise ne peut pas être ajouté à un seul lancer de dé ou à un autre nombre plus d'une fois. Par exemple, si deux règles différentes indiquent que vous pouvez ajouter votre bonus de maîtrise à un jet de sauvegarde de Sagesse, vous ajoutez tout de même le bonus une seule fois lorsque vous effectuez la sauvegarde.",
      bonusFactor:
        "Occasionnellement, votre bonus de maîtrise peut être multiplié ou divisé (doublé ou réduit de moitié, par exemple) avant que vous ne l'appliquiez. Par exemple, la caractéristique Expertise du voleur double le bonus de maîtrise pour certains tests d'aptitude. Si une circonstance suggère que votre bonus de maîtrise s'applique plus d'une fois au même jet, vous l'ajoutez toujours une seule fois et vous le multipliez ou le divisez une seule fois.",
      otherFactors:
        "De la même manière, si une caractéristique ou un effet vous permet de multiplier votre bonus de maîtrise lorsque vous effectuez un test d'aptitude qui ne bénéficierait normalement pas de votre bonus de maîtrise, vous n'ajoutez toujours pas le bonus au test. Pour ce test, votre bonus de maîtrise est de 0, étant donné que multiplier 0 par n'importe quel nombre donne toujours 0. Par exemple, si vous n'avez pas de compétence dans la compétence Histoire, vous ne bénéficiez d'aucun avantage d'une caractéristique qui vous permet de doubler votre bonus de maîtrise lorsque vous effectuez des tests d'Intelligence (Histoire).",
      generalRules:
        "En général, vous ne multipliez pas votre bonus de maîtrise pour les jets d'attaque ou les jets de sauvegarde. Si une caractéristique ou un effet vous permet de le faire, ces mêmes règles s'appliquent.",
    },
  },
  heroicInspiration: {
    heroicInspiration: "Inspiration héroïque",
    description:
      "Parfois, le DM ou une règle vous donne une Inspiration héroïque. Si vous avez une Inspiration héroïque, vous pouvez la dépenser pour relancer n'importe quel dé immédiatement après l'avoir lancé, et vous devez utiliser le nouveau lancer.",
    onlyOne:
      "<strong><em>Un seul à la fois.</em></strong> Vous ne pouvez jamais avoir plus d'une instance d'Inspiration héroïque. Si quelque chose vous donne une Inspiration héroïque et que vous l'avez déjà, vous pouvez la donner à un personnage joueur dans votre groupe qui n'en a pas.",
    gainInspiration:
      "<strong><em>Obtention d'Inspiration héroïque.</em></strong> Votre DM peut vous donner une Inspiration héroïque pour une variété de raisons. Typiquement, les DMs la décernent lorsque vous faites quelque chose particulièrement héroïque, en personnage, ou divertissant. C'est une récompense pour rendre le jeu plus amusant pour tout le monde.",
    otherRules:
      "D'autres règles peuvent permettre à votre personnage de gagner une Inspiration héroïque indépendamment de la décision du DM. Par exemple, les personnages humains commencent chaque jour avec une Inspiration héroïque.",
  },
  initiative: {
    label: "Initiative",
    slideover: {
      scoreCalculationDescription:
        "Les scores d'initiative peuvent remplacer les lancers de dés selon la discrétion de votre DM. Votre score d'initiative équivaut à 10 plus votre modificateur de DEX.",
      initiativeScore: "Score d'initiative",
      withAdvantage: "Avec Avantage",
      withDisadvantage: "Avec Désavantage",
      objective:
        "L'initiative détermine l'ordre des tours pendant le combat. Lorsque le combat commence, chaque participant lance l'initiative ; ils effectuent un test de Dextérité qui détermine leur place dans l'ordre d'initiative. Le DM lance pour les monstres.",
      surprise:
        "<strong><em>Surprise.</em></strong> Si un combattant est surpris par le début du combat, ce combattant a un Désavantage sur son jet d'initiative. Par exemple, si un embusqué commence le combat alors qu'il est caché d'un ennemi qui n'est pas conscient que le combat commence, cet ennemi est surpris.",
      order:
        "<strong><em>Ordre d'initiative.</em></strong> Le total du lancer d'un combattant est appelé son score d'initiative, ou Initiative en abrégé. Le DM classe les combattants, du plus élevé au plus bas Initiative. C'est l'ordre dans lequel ils agissent pendant chaque round. L'ordre d'initiative reste le même de round en round.",
      ties: "<strong><em>Égalités.</em></strong> Si une égalité se produit, le DM décide de l'ordre parmi les monstres à égalité, et les joueurs décident de l'ordre parmi les personnages à égalité. Le DM décide de l'ordre si l'égalité est entre un monstre et un personnage joueur.",
      replacementRule:
        "Parfois, un DM peut faire utiliser les scores d'initiative de ses combattants au lieu de lancer l'initiative. Votre score d'initiative équivaut à 10 plus votre modificateur de Dextérité. Si vous avez l'Avantage sur les jets d'initiative, augmentez votre score d'initiative de 5. Si vous avez le Désavantage sur ces jets, diminuez ce score de 5.",
    },
  },
  speeds: {
    speed: "Vitesse",
    speedTypes: SpeedTypeTextFr,
    feet: "pi.",
    slideover: {
      customizationTitle,
      sourcePlaceholder,
      selectOptions: FormsTextFr,
      overrideSpeeds: "Remplacer les vitesses",
      setMovementDisplay: "Affichage du mouvement",
      description:
        "Chaque personnage a une vitesse, qui est la distance en pieds que le personnage peut parcourir en 1 round. Ce nombre suppose de courtes rafales de mouvement énergique au milieu d'une situation mettant la vie en danger.",
      otherSpeedDescription:
        "Lorsque vous grimpez ou nagez, chaque pied de mouvement coûte 1 pied supplémentaire (2 pieds supplémentaires dans un terrain difficile), à moins qu'une créature n'ait une vitesse d'escalade ou de nage. À la discrétion du DM, grimper sur une surface verticale glissante ou avec peu de prises nécessite un test de Force (Athlétisme) réussi. De même, gagner de la distance dans une eau agitée peut nécessiter un test de Force (Athlétisme) réussi.",
      usingStrength: "Votre Force détermine la distance que vous pouvez sauter",
      longJump:
        "<strong>Long saut.</strong> Lorsque vous effectuez un long saut, vous parcourez un nombre de pieds égal à votre score de Force si vous vous déplacez d'au moins 10 pieds à pied immédiatement avant le saut. Lorsque vous effectuez un long saut sur place, vous ne pouvez sauter que la moitié de cette distance. Dans les deux cas, chaque pied que vous franchissez lors du saut coûte un pied de mouvement.",
      jumpingRule:
        "Cette règle suppose que la hauteur de votre saut n'a pas d'importance, comme un saut à travers un ruisseau ou un gouffre. À la discrétion de votre DM, vous devez réussir un test de Force (Athlétisme) DC 10 pour franchir un obstacle bas (pas plus haut qu'un quart de la distance du saut), comme une haie ou un mur bas. Sinon, vous le heurtez.",
      jumpLanding:
        "Lorsque vous atterrissez dans un terrain difficile, vous devez réussir un test de Dextérité (Acrobatie) DC 10 pour atterrir sur vos pieds. Sinon, vous atterrissez à terre.",
      highJump:
        "<strong>Saut en hauteur.</strong> Lorsque vous effectuez un saut en hauteur, vous sautez dans les airs d'un nombre de pieds égal à 3 + votre modificateur de Force (minimum de 0 pied) si vous vous déplacez d'au moins 10 pieds à pied immédiatement avant le saut. Lorsque vous effectuez un saut en hauteur sur place, vous ne pouvez sauter que la moitié de cette distance. Dans les deux cas, chaque pied que vous franchissez lors du saut coûte un pied de mouvement. Dans certaines circonstances, votre DM peut vous permettre de réussir un test de Force (Athlétisme) pour sauter plus haut que ce que vous pouvez normalement.",
      reach:
        "Vous pouvez étendre vos bras de la moitié de votre taille au-dessus de vous pendant le saut. Ainsi, vous pouvez atteindre au-dessus de vous une distance égale à la hauteur du saut plus 1 1/2 fois votre taille.",
      speedDistance: "Vitesse (pi.)",
    },
  },
  senses: {
    senses: "Sens",
    additionalSenses: "Types de sens supplémentaires",
    feet: "pi.",
    passivePerception: "Perception passive",
    passiveInvestigation: "Investigation passive",
    passiveInsight: "Intuition passive",
    sightsTypes: SightTypeTextFr,
    form: {
      customizationTitle,
      sourcePlaceholder,
      scorePlaceholder: "Score",
      distance: "Distance (pi.)",
      passivePerception: "Remplacer la Perception passive",
      passiveInvestigation: "Remplacer l'Investigation passive",
      passiveInsight: "Remplacer l'Intuition passive",
    },
    passiveChecks: "Tests passifs",
    passiveChecksDescription:
      "Un test passif est un type spécial de test d'aptitude qui n'implique aucun lancer de dé. Un tel test peut représenter le résultat moyen d'une tâche effectuée à plusieurs reprises, comme la recherche de portes secrètes encore et encore, ou peut être utilisé lorsque le DM veut déterminer secrètement si les personnages réussissent quelque chose sans lancer de dés, comme remarquer un monstre caché.",
    specialSenses: "Les sens spéciaux sont décrits ci-dessous.",
    blindsightDescription:
      "Un monstre avec la vision aveugle peut percevoir ses environs sans s'appuyer sur la vue, dans un rayon spécifique.",
    eyelessCreatures:
      "Les créatures sans yeux, comme les grimlocks et les oozes grays, ont généralement ce sens spécial, tout comme les créatures avec écholocation ou des sens accentués, comme les chauves-souris et les dragons vrais.",
    naturallyBlindMonster:
      "Si un monstre est naturellement aveugle, il a une note entre parenthèses indiquant que le rayon de sa vision aveugle définit la portée maximale de sa perception.",
    darkvisionDescription:
      "Un monstre avec la vision dans le noir peut voir dans le noir dans un rayon spécifique. Le monstre peut voir dans la lumière tamisée dans le rayon comme s'il s'agissait d'une lumière vive, et dans l'obscurité comme s'il s'agissait d'une lumière tamisée. Le monstre ne peut pas distinguer les couleurs dans l'obscurité, seulement les nuances de gris. De nombreuses créatures qui vivent sous terre ont ce sens spécial.",
    tremorsenseDescription:
      "Un monstre avec la perception des vibrations peut détecter et localiser l'origine des vibrations dans un rayon spécifique, à condition que le monstre et la source des vibrations soient en contact avec le même sol ou substance.",
    tremorsenseUsage:
      "La perception des vibrations ne peut pas être utilisée pour détecter les créatures volantes ou incorporelles. De nombreuses créatures terriennes, comme les ankhegs, ont ce sens spécial.",
    truesightDescription:
      "Un monstre avec la vision véritable peut, jusqu'à une portée spécifique, voir dans l'obscurité normale et magique, voir les créatures et objets invisibles, détecter automatiquement les illusions visuelles et réussir les jets de sauvegarde contre elles, et percevoir la forme originale d'un changeur de forme ou d'une créature transformée par la magie. De plus, le monstre peut voir dans le Plan Éthéré dans la même portée.",
  },
  defenses: {
    equipmentNames,
    defenses: "Défenses",
    emptyDefenses: "Résistances, Immunités, ou Vulnérabilités",
    magicalSleepImmunity: "Sommeil magique",
    diseaseImmunity: "Maladie",
    nonmagicalPhysical: (damageType: string) =>
      `${damageType} d'attaques non magiques`,
    fallBludgeoning: "Dégâts contondants de chute",
    none: "Aucune",
    custom: "Personnalisée",
    classNames: { ...CharacterClassTextFr, ...CharacterSubClassTextFr },
    classFeaturesNames: ClassFeatureTextFr,
    conditionNames: ConditionTextFr,
    damageTypeNames: DamageTypeTextFr,
    speciesFeaturesNames: SpeciesFeatureNameTextFr,
    slideover: {
      customizationTitle,
      sourcePlaceholder,
      defenseType: "Type de défense",
      resistances: "Résistances",
      immunities: "Immunitiés",
      vulnerabilities: "Vulnérabilités",
      removeDefense: "Supprimer la défense",
      defenseTypes: DefenseTypeTextFr,
      selectOptions: FormsTextFr,
    },
  },
  conditions: {
    conditions: "Conditions",
    noConditions: "Aucune condition active",
    conditionNames: ConditionTextFr,
    exhaustion: "Épuisement",
    level: "Niveau",
    conditionDescription: (condition: string) =>
      `Tant que vous avez la condition ${condition}, vous ressentez les effets suivants:`,
    exhaustionDescription: {
      cause:
        "Certaines capacités spéciales et dangers environnementaux, tels que la faim et les effets à long terme des températures gelées ou brûlantes, peuvent entraîner une condition spéciale appelée épuisement. L'épuisement est mesuré en six niveaux. Un effet peut donner à une créature un ou plusieurs niveaux d'épuisement, comme précisé dans la description de l'effet.",
      additionalEffects:
        "Si une créature déjà épuisée subit un autre effet qui cause l'épuisement, son niveau actuel d'épuisement augmente du montant spécifié dans la description de l'effet.",
      stackingEffects:
        "Une créature subit l'effet de son niveau actuel d'épuisement ainsi que de tous les niveaux inférieurs. Par exemple, une créature souffrant d'un épuisement de niveau 2 a sa vitesse divisée par deux et a un désavantage sur les tests d'aptitude.",
      recovery:
        "Un effet qui supprime l'épuisement réduit son niveau comme précisé dans la description de l'effet, avec tous les effets d'épuisement se terminant si le niveau d'épuisement d'une créature est réduit en dessous de 1.",
      longRest:
        "Terminer un repos long réduit le niveau d'épuisement d'une créature de 1, à condition que la créature ait également consommé de la nourriture et de la boisson. De plus, être ressuscité réduit le niveau d'épuisement d'une créature de 1.",
      removeAllExhaustion: "Retirer tout l'épuisement",
      table: {
        applied: "Appliqué",
        level: "Niveau",
        effect: "Effet",
        1: "Désavantage sur les tests d'aptitude",
        2: "Vitesse divisée par deux",
        3: "Désavantage sur les jets d'attaque et les jets de sauvegarde",
        4: "Points de vies maximum divisé par deux",
        5: "Vitesse réduite à 0",
        6: "Vous mourrez",
      },
    },
    Blinded: {
      conditionEffects: createUnorderedListDescription([
        "Une créature aveuglée ne peut pas voir et échoue automatiquement à tout test d'aptitude qui nécessite la vue.",
        "Les jets d'attaque contre la créature ont un avantage, et les jets d'attaque de la créature ont un désavantage.",
      ]),
    },
    Charmed: {
      conditionEffects: createUnorderedListDescription([
        "Une créature charmée ne peut pas attaquer le charmeur ni le cibler avec des capacités nuisibles ou des effets magiques.",
        "Le charmeur a un avantage sur tout test d'aptitude pour interagir socialement avec la créature.",
      ]),
    },
    Deafened: {
      conditionEffects: createUnorderedListDescription([
        "Une créature sourde ne peut pas entendre et échoue automatiquement à tout test d'aptitude qui nécessite l'ouïe.",
      ]),
    },
    Frightened: {
      conditionEffects: createUnorderedListDescription([
        "Une créature terrorisée a un désavantage sur les tests d'aptitude et les jets d'attaque tant que la source de sa peur est dans son champ de vision.",
        "La créature ne peut pas se déplacer volontairement plus près de la source de sa peur.",
      ]),
    },
    Grappled: {
      conditionEffects: createUnorderedListDescription([
        "Une créature agrippée a sa vitesse qui devient 0, et elle ne peut pas bénéficier de aucun bonus à sa vitesse.",
        "La condition se termine si l'agrippeur est neutralisé (voir la condition).",
        "La condition se termine également si un effet retire la créature agrippée de la portée de l'agrippeur ou de l'effet d'agression, comme lorsque une créature est jetée loin par le sort Vague tonnante.",
      ]),
    },
    Incapacitated: {
      conditionEffects: createUnorderedListDescription([
        "Une créature neutralisée ne peut pas prendre d'actions ou de réactions.",
      ]),
    },
    Invisible: {
      conditionEffects: createUnorderedListDescription([
        "Une créature invisible est impossible à voir sans l'aide d'une magie ou d'un sens spécial. Pour l'objectif de se cacher, la créature est fortement obscurcie. La localisation de la créature peut être détectée par tout bruit qu'elle fait ou par toute trace qu'elle laisse.",
        "Les jets d'attaque contre la créature ont un désavantage, et les jets d'attaque de la créature ont un avantage.",
      ]),
    },
    Paralyzed: {
      conditionEffects: createUnorderedListDescription([
        "Une créature paralysée est neutralisée (voir la condition) et ne peut pas bouger ni parler.",
        "La créature échoue automatiquement aux jets de sauvegarde de Force et de Dextérité. Les jets d'attaque contre la créature ont un avantage.",
        "Toute attaque qui touche la créature est un coup critique si l'attaquant se trouve à moins de 5 pieds de la créature.",
      ]),
    },
    Petrified: {
      conditionEffects: createUnorderedListDescription([
        "Une créature pétrifiée est transformée, ainsi que tout objet non magique qu'elle porte ou transporte, en une substance inanimée solide (généralement de la pierre). Son poids augmente d'un facteur de dix, et elle cesse de vieillir.",
        "La créature est neutralisée (voir la condition), ne peut pas bouger ni parler, et est consciente de ses environs.",
        "Les jets d'attaque contre la créature ont un avantage.",
        "La créature échoue automatiquement aux jets de sauvegarde de Force et de Dextérité.",
        "La créature a une résistance à tous les dégâts.",
        "La créature est immunisée contre le poison et les maladies, bien que le poison ou la maladie déjà présent dans son système soit suspendu, et non neutaliser.",
      ]),
    },
    Poisoned: {
      conditionEffects: createUnorderedListDescription([
        "Une créature empoisonnée a un désavantage sur les jets d'attaque et les tests d'aptitude.",
      ]),
    },
    Prone: {
      conditionEffects: createUnorderedListDescription([
        "Une créature à terre ne peut se déplacer qu'en rampant, à moins qu'elle ne se lève et termine ainsi la condition.",
        "La créature a un désavantage sur les jets d'attaque.",
        "Un jet d'attaque contre la créature a un avantage si l'attaquant est à moins de 5 pieds de la créature. Sinon, le jet d'attaque a un désavantage.",
      ]),
    },
    Restrained: {
      conditionEffects: createUnorderedListDescription([
        "Une créature restreinte a une vitesse de 0, et ne peut pas bénéficier de aucun bonus à sa vitesse.",
        "Les jets d'attaque contre la créature ont un avantage, et les jets d'attaque de la créature ont un désavantage.",
        "La créature a un désavantage sur les jets de sauvegarde de Dextérité.",
      ]),
    },
    Stunned: {
      conditionEffects: createUnorderedListDescription([
        "Une créature étourdie est neutralisée (voir la condition), ne peut pas bouger, et ne peut parler que balbutiant.",
        "La créature échoue automatiquement aux jets de sauvegarde de Force et de Dextérité.",
        "Les jets d'attaque contre la créature ont un avantage.",
      ]),
    },
    Unconscious: {
      conditionEffects: createUnorderedListDescription([
        "Une créature inconsciente est neutralisée (voir la condition), ne peut pas bouger ni parler, et est consciente de ses environs.",
        "La créature lâche tout ce qu'elle porte et tombe à terre.",
        "La créature échoue automatiquement aux jets de sauvegarde de Force et de Dextérité.",
        "Les jets d'attaque contre la créature ont un avantage.",
        "Toute attaque qui touche la créature est un coup critique si l'attaquant se trouve à moins de 5 pieds de la créature.",
      ]),
    },
  },
  armorClass: {
    equipmentNames,
    topLine: "Classe",
    bottomLine: "d'armure",
    slideover: {
      customizationTitle,
      armorClass: "Classe d'armure",
      description:
        "Votre Classe d'armure (CA) représente la qualité de votre personnage pour éviter d'être blessé en combat. Les éléments qui contribuent à votre CA incluent l'armure que vous portez, le bouclier que vous portez, et votre modificateur de Dextérité. Tous les personnages ne portent pas d'armure ou de bouclier, cependant. Sans armure ni bouclier, la CA de votre personnage équivaut à 10 + son modificateur de Dextérité. Si votre personnage porte une armure, un bouclier, ou les deux, calculez sa CA en utilisant les règles de la section Équipement. Notez votre CA sur votre fiche de personnage.",
      override: "Remplacé",
      factorLabels: {
        baseArmor: "Armure de base",
        armor: "Armure",
        shield: "Bouclier",
        dexterityBonus: "Bonus de Dextérité",
        armorAndDexBonus: "Armure de base + DEX (Remplacé)",
        unarmoredBonus: "Bonus sans armure",
        magicBonus: "Bonus magique",
        miscBonus: "Bonus divers",
      },
      sourceLabels: {
        none: "Aucune",
        unarmoredDefense: "Défense sans armure",
      },
      form: {
        sourcePlaceholder,
        currentAC: "Remplacer CA",
        baseAC: "Remplacer armure de Base + DEX",
        magicBonuses: "Bonus magique additionnel",
        additionalBonus: "Autres bonus",
      },
    },
  },
  proficiencies: {
    proficienciesAndTraining: "Maîtrises et entraînements",
    none: "Aucune",
    armor: "Armure",
    weapons: "Armes",
    tools: "Outils",
    languages: "Langues",
    armorTypes: ArmorTextFr,
    armorCategories: ArmorCategoryTextFr,
    weaponNames: WeaponsTextFr,
    toolNames: ToolsTextFr,
    languageNames: LanguageTextFr,
    slideover: {
      sourcePlaceholder,
      enterName: "Entrez un nom",
      removeProficiency: "Supprimer la maîtrise",
      addNewProficiencies: "Ajouter de nouvelles maîtrises",
      selectOptions: FormsTextFr,
      existing: "Existante",
      custom: "Personnalisée",
      customTool: (suffix) => `Outil personnalisé ${suffix}`,
      customLanguage: (suffix) => `Langue personnalisée ${suffix}`,
    },
  },
  skills: {
    proficiencyAbbreviation: "Maîtr",
    modifierAbbreviation: "Mod",
    skillHeader: "Habiteté",
    bonusHeader: "Bonus",
    manageSkills: "Habiletés",
    skills: SkillsTextFr,
    abilities: AbilityTextFr,
    proficiencyLevels: ProficiencyLevelTextFr,
    slideover: {
      customizationTitle,
      equipmentNames,
      classFeaturesNames: ClassFeatureTextFr,
      featNames: FeatTextFr,
      conditionNames: ConditionTextFr,
      equipmentDisadvantage: "ne maîtrise pas l'armure portée",
      exhaustionLevelSource: (level) => `Épuisement niveau ${level}`,
      description: {
        [SkillName.ACROBATICS]:
          "Acrobaties vous permet de faire des acrobaties, de vous équilibrer sur une surface étroite, de grimper sans équipement, ou de sauter.",
        [SkillName.ANIMAL_HANDLING]:
          "Dressage vous permet de calmer ou d'entraîner un animal, ou de faire en sorte qu'un animal se comporte d'une certaine manière.",
        [SkillName.ARCANA]:
          "Arcanes vous permet de rappeler des connaissances sur les sorts, les objets magiques, et les plans d'existence.",
        [SkillName.ATHLETICS]:
          "Athlétisme vous permet de sauter plus loin que normalement, de rester à flot dans l'eau agitée, ou de casser quelque chose.",
        [SkillName.DECEPTION]:
          "Tromperie vous permet de dire un mensonge convaincant, ou de porter un déguisement de manière convaincante.",
        [SkillName.HISTORY]:
          "Histoire vous permet de rappeler des connaissances sur les événements historiques, les personnes, les nations, et les cultures.",
        [SkillName.INSIGHT]:
          "Intuition vous permet de discerner l'humeur et les intentions d'une personne.",
        [SkillName.INTIMIDATION]:
          "Intimidation vous permet de redouter ou d'effrayer quelqu'un pour qu'il fasse ce que vous voulez.",
        [SkillName.INVESTIGATION]:
          "Investigation vous permet de trouver des informations obscures dans les livres, ou de déduire comment quelque chose fonctionne.",
        [SkillName.MEDECINE]:
          "Médecine vous permet de diagnostiquer une maladie, ou de déterminer ce qui a tué les récemment tués.",
        [SkillName.NATURE]:
          "Nature vous permet de rappeler des connaissances sur le terrain, les plantes, les animaux, et le temps.",
        [SkillName.PERCEPTION]:
          "Perception vous permet d'utiliser une combinaison de sens pour remarquer quelque chose qui est facile à rater.",
        [SkillName.PERFORMANCE]:
          "Performance vous permet de jouer un rôle, raconter une histoire, interpréter de la musique, ou danser.",
        [SkillName.PERSUASION]:
          "Persuasion vous permet de convaincre quelqu'un de manière honnête et gracieuse.",
        [SkillName.RELIGION]:
          "Religion vous permet de rappeler des connaissances sur les dieux, les rituels religieux, et les symboles sacrés.",
        [SkillName.SLEIGHT_OF_HAND]:
          "Escamotage vous permet de pick un sac, de cacher un objet portable, ou de faire du legerdemain.",
        [SkillName.STEALTH]:
          "Discrétion vous permet de vous échapper à l'attention en bougeant en douceur et en vous cachant derrière des choses.",
        [SkillName.SURVIVAL]:
          "Survie vous permet de suivre des traces, de forer, de trouver un sentier, ou d'éviter les dangers naturels.",
      },
      selectOptions: FormsTextFr,
      form: {
        sourcePlaceholder,
        overrideScore: "Remplacer l'habilité",
        magicBonus: "Bonus magique d'habilité",
        additionalBonus: "Autres bonus d'habilité",
        proficiencyLevel: "Niveau de maîtrise",
        statOverride: "Remplacer l'attribut de l'habilité",
      },
    },
  },
  savingThrows: {
    equipmentNames,
    abilities: AbilityTextFr,
    proficiencyLevels: ProficiencyLevelTextFr,
    savingThrow: (ability) => `Jet de sauvegarde de ${ability}`,
    savingThrows: "Jets de sauvegarde",
    classFeaturesNames: ClassFeatureTextFr,
    speciesFeaturesNames: SpeciesFeatureNameTextFr,
    featNames: FeatTextFr,
    conditionNames: ConditionTextFr,
    spellSavingThrowAdvantage: "contre les sorts",
    spellAndMagicAdvantage: "contre les sorts et effets magiques",
    equipmentDisadvantage: (abilityAdvantage) =>
      `sur les saves de ${AbilityTextFr[abilityAdvantage.name]
        .substring(0, 3)
        .toUpperCase()} quand vous ne maîtrisez pas l'armure portée`,
    savingThrowAdvantage: (abilityAdvantage) =>
      `sur les saves de ${AbilityTextFr[abilityAdvantage.name]
        .substring(0, 3)
        .toUpperCase()}`,
    savingThrowBonus: (bonus) => `+${bonus} sur les saves`,
    conditionDisadvantage: (abilityAdvantage) =>
      `sur les saves de ${AbilityTextFr[abilityAdvantage.name]
        .substring(0, 3)
        .toUpperCase()}`,
    exhaustionDisadvantage: "sur tous les saves",
    exhaustionLevelSource: (level) => `Épuisement niveau ${level}`,
    slideover: {
      customizationTitle,
      savingThrowModifiers: "Modificateurs de jet de sauvegarde",
      description:
        "Un jet de sauvegarde — aussi appelé un «save» — représente une tentative de résister à un sort, à un piège, à un poison, à une maladie, ou à une menace similaire. Vous ne décidez généralement pas de faire un jet de sauvegarde ; vous êtes forcé de le faire parce que votre personnage ou monstre est en danger.",
      howToRoll:
        "Pour faire un jet de sauvegarde, lancez un d20 et ajoutez le modificateur d'aptitude approprié. Par exemple, vous utilisez le modificateur de Dextérité pour un jet de sauvegarde de Dextérité.",
      modifiers:
        "Un jet de sauvegarde peut être modifié par un bonus ou un malus situationnel et peut être affecté par l'avantage et le désavantage, comme déterminé par le DM.",
      proficiencies:
        "Chaque classe donne la maîtrise d'au moins deux jets de sauvegarde. Le magicien, par exemple, est compétent dans les sauvegardes d'Intelligence. Comme pour les compétences, la maîtrise d'un jet de sauvegarde permet à un personnage d'ajouter son bonus de maîtrise aux jets de sauvegarde effectués en utilisant un score d'aptitude particulier. Certains monstres ont également des compétences de jet de sauvegarde.",
      difficultyClass:
        "La Classe de Difficulté pour un jet de sauvegarde est déterminée par l'effet qui le cause. Par exemple, la DC pour un jet de sauvegarde autorisé par un sort est déterminée par la capacité de lancement de sorts du lanceur et son bonus de maîtrise.",
      resultOutcome:
        "Le résultat d'un jet de sauvegarde réussi ou raté est également détaillé dans l'effet qui permet le jet de sauvegarde. Habituellement, un jet de sauvegarde réussi signifie qu'une créature ne subit aucun mal, ou un mal réduit, d'un effet.",
      selectOptions: FormsTextFr,
      form: {
        sourcePlaceholder,
        overrideScore: "Remplacer le jet de sauvegarde",
        magicBonus: "Bonus magique du jet de sauvegarde",
        additionalBonus: "Autres bonus du jet de sauvegarde",
        proficiencyLevel: "Niveau de maîtrise du jet de sauvegarde",
      },
    },
  },
  abilities: {
    abilityNames: AbilityTextFr,
    skills: SkillsTextFr,
    abilityScoreSummary: AbilityScoreSummaryTextFr,
    Strength: {
      description:
        "La Force mesure la puissance corporelle, l'entraînement athlétique et l'ampleur de vos capacités à exercer une force physique brute.",
      strengthChecks: "Tests de Force",
      strengthChecksDescription:
        "Un test de Force peut modéliser toute tentative de soulever, pousser, tirer ou casser quelque chose, de forcer votre corps à travers un espace, ou d'appliquer autrement une force brute à une situation. Le skill Athlétisme reflète l'aptitude dans certains types de tests de Force.",
      athletics:
        "Votre test de Force (Athlétisme) couvre les situations difficiles que vous rencontrez lors d'escalade, de saut ou de natation. Les exemples incluent les activités suivantes :",
      climbing:
        "Vous tentez d'escalader un rocher raide ou glissant, évitez les dangers en grimpant sur un mur, ou vous accrochez à une surface tandis qu'une autre créature tente de vous faire tomber.",
      jumping:
        "Vous essayez de faire un saut sur une distance inhabituellement longue ou vous effectuez un stunt en plein saut.",
      swimming:
        "Vous luttez pour nager ou rester à flotter dans des courants dangereux, des vagues déchaînées ou des zones de varech épais. Ou une autre créature essaie de vous pousser ou tirer sous l'eau ou d'interférer avec votre nage.",
      otherStrengthChecks: "Autres tests de Force",
      tasks:
        "Votre DM peut vous demander de faire un test de Force lorsque vous essayez d'accomplir une tâche qui nécessite de la force physique brute, comme forcer une porte ou briser des chaînes. Par exemple, si vous essayez de forcer une porte fermée, votre DM peut vous demander de faire un test de Force (Athlétisme).",
      openDoors: "Forcer une porte bloquée, verrouillée ou barricadée",
      breakObjects: "Se libérer de liens",
      passSmallPassages: "Pousser à travers un tunnel qui est trop petit",
      hangTough: "S'accrocher à un chariot pendant qu'on vous traîne derrière",
      tipStatue: "Renverser une statue",
      stopBoulder: "Empêcher un rocher de rouler",
      attackRollsandDamage: "Jets d'attaque et dégâts",
      addModifier:
        "Vous ajoutez votre modificateur de Force à votre jet d'attaque et à votre jet de dégâts lorsque vous attaquez avec une arme de mêlée telle qu'une masse, une hache de combat ou une javeline. Vous utilisez les armes de mêlée pour effectuer des attaques de mêlée en combat à mains nues, et certaines d'entre elles peuvent être lancées pour effectuer une attaque à distance.",
      liftingandCarrying: "Porter et transporter",
      liftingLimit:
        "Votre score de Force détermine la quantité de poids que vous pouvez porter. Les termes suivants définissent ce que vous pouvez soulever ou transporter.",
      carryingLimit:
        "<strong>Capacité de transport.</strong> Votre capacité de transport est votre score de Force multiplié par 15. Il s'agit du poids (en livres) que vous pouvez transporter, ce qui est suffisant pour que la plupart des personnages n'aient généralement pas à s'en soucier.",
      pushingDragLift:
        "<strong>Pousser, tirer ou soulever.</strong> Vous pouvez pousser, tirer ou soulever un poids en livres jusqu'à deux fois votre capacité de transport (ou 30 fois votre score de Force). Lorsque vous poussez ou tirez un poids dépassant votre capacité de transport, votre vitesse diminue à 5 pieds.",
      sizeStrength:
        "<strong>Taille et Force.</strong> Les créatures plus grandes peuvent porter plus de poids, tandis que les créatures Tiny peuvent transporter moins de poids. Pour chaque catégorie de taille au-dessus du Moyen, doublez la capacité de transport de la créature et la quantité qu'elle peut pousser, tirer ou soulever. Pour une créature Tiny, divisez par deux ces poids.",
      variantEncumbrance: "Variante: Encombrement",
      simpleRules:
        "Les règles pour soulever et transporter sont délibérément simples. Voici une variante si vous cherchez des règles plus détaillées pour déterminer comment un personnage est entravé par le poids de son équipement.",
      emcumbranceRules:
        "Si vous transportez un poids supérieur à 5 fois votre score de Force, vous êtes <strong>accablé</strong>, ce qui signifie que votre vitesse diminue de 10 pieds.",
      overEncumbered:
        "Si vous transportez un poids supérieur à 10 fois votre score de Force, jusqu'à votre capacité de transport maximale, vous êtes plutôt <strong>lourdement accablé</strong>, ce qui signifie que votre vitesse diminue de 20 pieds et que vous avez un désavantage sur les tests d'aptitude, les jets d'attaque et les jets de sauvegarde qui utilisent la Force, la Dextérité ou la Constitution.",
    },
    Dexterity: {
      description:
        "La Dextérité mesure l'agilité, les réflexes et l'équilibre.",
      dexterityChecks: "Tests de Dextérité",
      dexterityChecksDescription:
        "Un test de Dextérité peut modéliser toute tentative de se déplacer habilement, rapidement ou silencieusement, ou pour éviter de tomber sur un terrain difficile. Les compétences d'Acrobatie, d'Escamotage et de Furtivité reflètent l'aptitude dans certains types de tests de Dextérité.",
      acrobatics:
        "Votre test de Dextérité (Acrobatie) couvre votre tentative de rester debout dans une situation délicate, comme lorsque vous essayez de courir sur une feuille de glace, de rester en équilibre sur une corde raide, ou de rester debout sur le pont d'un navire qui tangue. Le DM peut également demander un test de Dextérité (Acrobatie) pour voir si vous pouvez effectuer des acrobaties, y compris des plongeons, des roulades, des entrechats et des sauts.",
      sleightOfHand:
        "Lorsque vous tentez un acte de prestidigitation ou de tromperie manuelle, comme planter quelque chose sur quelqu'un d'autre ou dissimuler un objet sur vous, effectuez un test de Dextérité (Escamotage). Le DM peut également demander un test de Dextérité (Escamotage) pour déterminer si vous pouvez subtiliser une bourse à une autre personne ou glisser quelque chose hors de la poche d'une autre personne.",
      stealth:
        "Faites un test de Dextérité (Furtivité) lorsque vous tentez de vous cacher des ennemis, de passer inaperçu devant les gardes, de vous échapper sans être remarqué ou de vous approcher discrètement d'une personne sans être vue ni entendue.",
      otherDexterityChecks: "Autres tests de Dextérité",
      tasks:
        "Le DM peut demander un test de Dextérité lorsque vous essayez d'accomplir des tâches comme les suivantes :",
      controlLaden:
        "Contrôler un chariot lourdement chargé sur une descente raide",
      steer: "Diriger un char autour d'un virage serré",
      pickLock: "Crocheter une serrure",
      disableTrap: "Désactiver une piège",
      tieUp: "Lier un prisonnier",
      untieBonds: "Se libérer des liens",
      playInstrument: "Jouer d'un instrument à cordes",
      craftObject: "Créer un objet petit ou détaillé",
      attackRollsandDamage: "Jets d'attaque et dégâts",
      addModifier:
        "Vous ajoutez votre modificateur de Dextérité à votre jet d'attaque et à votre jet de dégâts lorsque vous attaquez avec une arme à distance, telle qu'une fronde ou un arc long. Vous pouvez également ajouter votre modificateur de Dextérité à votre jet d'attaque et à votre jet de dégâts lorsque vous attaquez avec une arme de mêlée qui a la propriété finesse, telle qu'un poignard ou une rapière.",
      armorClass: "Classe d'armure",
      armorClassDescription:
        "Selon l'armure que vous portez, vous pouvez ajouter une partie ou la totalité de votre modificateur de Dextérité à votre Classe d'armure.",
      initiative: "Initiative",
      initiativeDescription:
        "Au début de chaque combat, vous lancez l'initiative en faisant un test de Dextérité. L'initiative détermine l'ordre des tours des créatures en combat.",
      hiding: "Cacher",
      whenToHide:
        "Le DM décide quand les circonstances sont appropriées pour se cacher. Lorsque vous tentez de vous cacher, effectuez un test de Dextérité (Furtivité). Tant que vous n'êtes pas découvert ou que vous ne cessez de vous cacher, ce test est contesté par le test de Sagesse (Perception) de toute créature qui recherche activement des signes de votre présence.",
      cannotHide:
        "Vous ne pouvez pas vous cacher d'une créature qui peut vous voir clairement, et vous révélez votre position si vous faites du bruit, comme crier un avertissement ou renverser un vase. Une créature invisible peut toujours essayer de se cacher. Des signes de son passage peuvent encore être remarqués, et elle doit rester silencieuse.",
      combatHide:
        "En combat, la plupart des créatures restent vigilantes face aux signes de danger tout autour, donc si vous sortez de votre cachette et approchez d'une créature, elle vous voit généralement. Cependant, dans certaines circonstances, le DM peut vous permettre de rester caché pendant que vous vous approchez d'une créature distrait, ce qui vous permet d'obtenir un avantage sur un jet d'attaque avant d'être vu.",
      passivePerception:
        "<strong>Perception passive.</strong> Lorsque vous êtes caché, il y a une chance qu'une créature vous remarque même si elle ne cherche pas activement. Pour déterminer si une telle créature vous remarque, le DM compare votre test de Dextérité (Furtivité) avec le score de perception passive de cette créature, qui équivaut à 10 + le modificateur de Sagesse de la créature, ainsi que tout autre bonus ou pénalité. Si la créature a un avantage, ajoutez 5. Pour un désavantage, soustrayez 5.",
      perceptionExample:
        "Par exemple, si un personnage de 1er niveau (avec un bonus de compétence de +2) a une Sagesse de 15 (un modificateur de +2) et est compétent en Perception, il ou elle a une perception passive de 14.",
      whatYouCanSee:
        "<strong>Que pouvez-vous voir ?</strong> Un des principaux facteurs dans la détermination si vous pouvez trouver une créature ou un objet caché est la qualité de votre vision dans une zone, qui peut être <strong>légèrement</strong> ou <strong>fortement obscurcie&nbsp;</strong>.",
    },
    Constitution: {
      description:
        "La Constitution mesure la santé, l'endurance et la force vitale.",
      constitutionChecks: "Tests de Constitution",
      constitutionChecksDescription:
        "Les tests de Constitution sont rares, et aucune compétence ne s'applique aux tests de Constitution, car l'endurance que cette capacité représente est principalement passive plutôt que d'impliquer un effort spécifique de la part d'un personnage ou d'un monstre. Un test de Constitution peut modéliser votre tentative de dépasser les limites normales, cependant.",
      tasks:
        "Le DM peut demander un test de Constitution lorsque vous tentez d'accomplir des tâches comme les suivantes :",
      holdBreath: "Retenir votre souffle",
      marchForHours:
        "Marcher ou travailler pendant plusieurs heures sans repos",
      notSleep: "Ne pas dormir",
      surviveWithoutFoodOrWater: "Survivre sans nourriture ni eau",
      drinkALot: "Boire une bouteille entière de bière d'un coup",
      hitPoints: "Points de vie",
      modifier:
        "Votre modificateur de Constitution contribue à vos points de vie. En général, vous ajoutez votre modificateur de Constitution à chaque D6 que vous lancez pour vos points de vie.",
      modifierModification:
        "Si votre modificateur de Constitution change, votre maximum de points de vie change également, comme si vous aviez le nouveau modificateur depuis le niveau 1. Par exemple, si vous augmentez votre score de Constitution lorsque vous atteignez le niveau 4 et que votre modificateur de Constitution passe de +1 à +2, vous ajustez votre maximum de points de vie comme si le modificateur avait toujours été +2. Ainsi, vous ajoutez 3 points de vie pour vos trois premiers niveaux, puis vous lancez vos points de vie pour le niveau 4 en utilisant votre nouveau modificateur. Ou si vous êtes au niveau 7 et qu'un effet diminue votre score de Constitution pour réduire votre modificateur de Constitution de 1, votre maximum de points de vie est réduit de 7.",
    },
    Intelligence: {
      description:
        "L'Intelligence mesure l'acuité mentale, la précision du rappel et la capacité de raisonnement.",
      intelligenceChecks: "Tests d'Intelligence",
      intelligenceChecksDescription:
        "Un test d'Intelligence peut modéliser toute tentative de s'appuyer sur ses connaissances, de rappeler des faits ou de résoudre des problèmes. Les compétences d'Arcana, d'Histoire, d'Investigation, de Nature et de Religion reflètent l'aptitude dans certains types de tests d'Intelligence.",
      arcana:
        "Votre test d'Intelligence (Arcane) mesure votre capacité à rappeler des connaissances sur les sorts, les objets magiques, les symboles surnaturels, les traditions magiques, les plans d'existence et les habitants de ces plans.",
      history:
        "Votre test d'Intelligence (Histoire) mesure votre capacité à rappeler des connaissances sur les événements historiques, les personnes légendaires, les royaumes anciens, les conflits passés, les guerres récentes et les civilisations perdues.",
      investigation:
        "Lorsque vous cherchez des indices et faites des déductions basées sur ces indices, vous effectuez un test d'Intelligence (Investigation). Vous pourriez déduire l'emplacement d'un objet caché, discerner à partir de l'apparence d'une blessure quel type d'arme l'a infligée, ou déterminer le point le plus faible dans un tunnel qui pourrait provoquer son effondrement. Parcourir des parchemins anciens à la recherche d'un fragment de connaissance caché peut également nécessiter un test d'Intelligence (Investigation).",
      nature:
        "Votre test d'Intelligence (Nature) mesure votre capacité à rappeler des connaissances sur le terrain, les plantes et les animaux, le temps et les cycles naturels.",
      religion:
        "Votre test d'Intelligence (Religion) mesure votre capacité à rappeler des connaissances sur les divinités, les rites et les prières, les hiérarchies religieuses, les symboles sacrés et les pratiques des cultes secrets.",
      otherIntelligenceChecks: "Autres Tests d'Intelligence",
      tasks:
        "Le DM peut demander un test d'Intelligence lorsque vous tentez d'accomplir les tâches suivantes :",
      communicate: "Communiquer avec une créature sans utiliser de mots",
      estimateValue: "Estimer la valeur d'un objet précieux",
      createDisguise: "Créer un déguisement pour passer pour un garde de ville",
      forgeDocument: "Forge un document",
      recallLore: "Rappeler des connaissances sur une art ou un métier",
      winGameOfSkills: "Gagner un jeu de compétence",
      spellCastingAbility: "Attribut de lancement de sorts",
      spellCasters:
        "Les Artificiers, certains Chasseurs de sang et les Magiciens utilisent l'Intelligence comme capacité de lancement de sorts, ce qui aide à déterminer la DC des jets de sauvegarde des sorts qu'ils lancent.",
    },
    Wisdom: {
      description:
        "La Sagesse reflète votre degré d'harmonie avec le monde qui vous entoure et représente la perception et l'intuition.",
      wisdomChecks: "Tests de Sagesse",
      wisdomChecksDescription:
        "Un test de Sagesse peut refléter un effort pour lire le langage corporel, comprendre les sentiments d'une personne, remarquer des choses sur l'environnement, ou s'occuper d'une personne blessée. Les compétences Entraînement aux animaux, Perspicacité, Médecine, Perception et Survie reflètent l'aptitude dans certains types de tests de Sagesse.",
      animalHandling:
        "Lorsqu'il y a une question de savoir si vous pouvez calmer un animal domestiqué, empêcher une monture d'être effrayée ou deviner les intentions d'un animal, le DM peut demander un test de Sagesse (Dressage). Vous effectuez également un test de Sagesse (Dressage) pour contrôler votre monture lorsque vous tentez une manœuvre risquée.",
      insight:
        "Votre test de Sagesse (Intuition) détermine si vous pouvez déterminer les véritables intentions d'une créature, par exemple lorsque vous cherchez à déceler un mensonge ou à prédire le prochain mouvement de quelqu'un. Cela implique de recueillir des indices à partir du langage corporel, des habitudes de parole et des changements de manières.",
      medicine:
        "Un test de Sagesse (Médecine) vous permet d'essayer de stabiliser un compagnon mourant ou de diagnostiquer une maladie.",
      perception:
        "Votre test de Sagesse (Perception) vous permet de repérer, d'entendre ou de détecter autrement la présence de quelque chose. Il mesure votre conscience générale de votre environnement et la finesse de vos sens.",
      findingHiddenObject: "Trouver un objet caché",
      lookForObject:
        "Quand votre personnage cherche un objet caché tel qu'une porte secrète ou un piège, le DM vous demande généralement de faire un test de Sagesse (Perception). Un tel test peut être utilisé pour trouver des détails cachés ou d'autres informations et indices que vous pourriez autrement négliger.",
      describeObject:
        "Dans la plupart des cas, vous devez décrire où vous regardez afin que le DM puisse déterminer vos chances de succès. Par exemple, une clé est cachée sous un ensemble de vêtements pliés dans le tiroir supérieur d'une commode. Si vous dites au DM que vous faites les cent pas dans la pièce, en regardant les murs et les meubles à la recherche d'indices, vous n'avez aucune chance de trouver la clé, quel que soit le résultat de votre test de Sagesse (Perception). Vous devrez préciser que vous ouvriez les tiroirs ou que vous fouilliez la commode pour avoir une chance de réussir.",
      survival:
        "Le DM peut vous demander de faire un test de Sagesse (Survie) lorsque vous essayez de suivre des traces, de chasser du gibier sauvage, de guider votre groupe à travers des terres gelées, d'identifier des signes que des ours-hiboux vivent à proximité, de prédire le temps ou d'éviter les sables mouvants et autres dangers naturels.",
      otherWisdomChecks: "Autres tests de Sagesse",
      tasks:
        "Le DM peut demander un test de Sagesse lorsque vous essayez d'accomplir des tâches comme les suivantes :",
      gutFeeling: "Avoir un pressentiment sur la marche à suivre",
      discernElement: "Discerner si un élément est naturel ou magique",
      spellCastingAbility: "Attribut de lancement de sorts",
      spellCasters:
        "Les Clercs, Druides, Rôdeurs et certains Chasseurs de sang utilisent la Sagesse comme capacité de lancement de sorts, ce qui aide à déterminer la DC des jets de sauvegarde des sorts qu'ils lancent.",
    },
    Charisma: {
      description:
        "Le Charisme mesure votre capacité à interagir efficacement avec les autres. Il comprend des facteurs tels que la confiance et l'éloquence, et peut représenter une personnalité charmante ou autoritaire.",
      charismaChecks: "Tests de Charisme",
      charismaChecksDescription:
        "Un test de Charisme peut être requis lorsque vous tentez d'influencer ou de divertir les autres, lorsque vous essayez de faire une impression ou de raconter un mensonge convaincant, ou lorsque vous naviguez dans une situation sociale délicate. Les compétences de Tromperie, d'Intimidation, de Performance et de Persuasion reflètent l'aptitude dans certains types de tests de Charisme.",
      deception:
        "Votre test de Charisme (Tromperie) détermine si vous pouvez cacher efficacement la vérité, soit verbalement, soit par vos actions. Cette tromperie peut encompass tout, depuis induire les autres en erreur par l'ambiguïté jusqu'à raconter des mensonges ouvertement. Les situations typiques incluent essayer de convaincre un garde, duper un commerçant, gagner de l'argent par le jeu, passer pour quelqu'un d'autre en masque, atténuer les soupçons d'autrui avec des assurances fausses, ou garder un visage neutre tout en racontant un mensonge évident.",
      intimidation:
        "Lorsque vous tentez d'influencer quelqu'un par des menaces ouvertes, des actions hostiles et la violence physique, le DM peut vous demander de faire un test de Charisme (Intimidation). Les exemples incluent essayer de soutirer des informations à un prisonnier, convaincre des voyous de rue de se retirer d'une confrontation, ou utiliser le bord d'une bouteille cassée pour convaincre un vizir moqueur de reconsidérer une décision.",
      performance:
        "Votre test de Charisme (Performance) détermine combien vous pouvez plaire à une audience avec de la musique, de la danse, de l'acting, du récit ou une autre forme d'entertainment.",
      persuasion:
        "Lorsque vous tentez d'influencer quelqu'un ou un groupe de personnes avec tact, des manières sociales ou une nature bienveillante, le DM peut vous demander de faire un test de Charisme (Persuasion). En général, vous utilisez la persuasion lorsque vous agissez dans la bonne foi, pour favoriser les amitiés, formuler des demandes cordiales ou exposer une bonne éthique. Les exemples de persuasion incluent convaincre un chambrier de laisser votre groupe voir le roi, négocier la paix entre des tribus en guerre ou inspirer une foule de habitants.",
      otherCharismaChecks: "Autres tests de Charisme",
      tasks:
        "Le DM peut demander un test de Charisme lorsque vous essayez d'accomplir des tâches comme les suivantes :",
      talkToPeople:
        "Parler à des gens pour obtenir des informations, des rumeurs et des potins",
      blendInCrowd:
        "Mélanger à une foule pour comprendre les sujets principaux de la conversation",
      spellCastingAbility: "Attribut de lancement de sorts",
      spellCasters:
        "Les Barde, Paladin, Sorcier et Démonistes utilisent le Charisme comme capacité de lancement de sorts, ce qui aide à déterminer la DC des jets de sauvegarde des sorts qu'ils lancent.",
    },
  },
};
