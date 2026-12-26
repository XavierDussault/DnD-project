import SpeedText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/SpeedText";
import { FormsTextFr } from "../../FormsTextFr";
import { SpeedTypeTextFr } from "./SpeedTypeTextFr";

export const SpeedTextFr: SpeedText = {
  speed: "Vitesse",
  speedTypes: SpeedTypeTextFr,
  feet: "pi.",
  slideover: {
    customizationTitle: "Personnaliser",
    sourcePlaceholder: "Notes de la source...",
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
};
