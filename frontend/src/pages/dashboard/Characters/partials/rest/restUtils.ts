import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import RestText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/RestText";
import { translateOptionText } from "@/pages/dashboard/CharacterBuilder/builder.utils";
import { Character } from "~dtos/dto/character-dto";
import { RestType } from "~dtos/enums/rest-type";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import {
  getAllFeatureOwners,
  getResolvedFeatureUses,
} from "~dtos/utils/actionsUtils";
import { getChosenOptionUses } from "~dtos/utils/optionEffectsUtils";

export function getRestRecoverySources(
  character: Character,
  restType: RestType,
  restText: RestText,
  actionText: CharacterSheetText["actions"],
) {
  const actions = getAllFeatureOwners(character)
    .flatMap((owner) =>
      getResolvedFeatureUses(character, owner).map((action) => ({
        ...action,
        owner,
      })),
    )
    .filter(({ limitedUse }) => {
      if (restType === RestType.SHORT) {
        return limitedUse?.recharge === SlotRecharge.SHORT_REST;
      }
      return (
        limitedUse?.recharge === SlotRecharge.SHORT_REST ||
        limitedUse?.recharge === SlotRecharge.LONG_REST
      );
    })
    .map(({ owner }) => {
      switch (owner.kind) {
        case "classFeature":
          return (
            actionText.classFeatureNames[owner.feature.name] ??
            owner.feature.name
          );
        case "speciesFeature":
          return (
            actionText.speciesFeatureNames[owner.feature.name] ??
            owner.feature.name
          );
        case "classFeat":
        case "speciesFeat":
        case "characterFeat":
          return actionText.featNames[owner.feat.name] ?? owner.feat.name;
      }
    })
    .filter((name): name is string => Boolean(name));

  const canRecharge = (recharge: SlotRecharge) =>
    restType === RestType.SHORT
      ? recharge === SlotRecharge.SHORT_REST
      : recharge === SlotRecharge.SHORT_REST ||
        recharge === SlotRecharge.LONG_REST;
  const invocations = getChosenOptionUses(character)
    .filter(({ limitedUse }) => canRecharge(limitedUse.recharge))
    .map(({ trackingId }) =>
      translateOptionText("eldritchInvocation", trackingId, "className"),
    );
  const slots = character.spellSlotUsages.some(
    ({ recharge, poolType }) =>
      poolType === SpellSlotPoolType.SPELLCASTING && canRecharge(recharge),
  )
    ? [restText.long.spellSlots]
    : [];
  const pactMagic = character.spellSlotUsages.some(
    ({ recharge, poolType }) =>
      poolType === SpellSlotPoolType.PACT_MAGIC && canRecharge(recharge),
  )
    ? [restText.long.pactMagicSlots]
    : [];

  return [...new Set([...actions, ...invocations, ...slots, ...pactMagic])];
}
