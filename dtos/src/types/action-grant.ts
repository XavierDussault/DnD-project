import { Character } from "~dtos/dto/character-dto";
import { Damage } from "~dtos/dto/damage";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { ShapeName } from "~dtos/enums/shape-name";
import { TimeUnit } from "~dtos/enums/time-unit";

export type CharacterResolvable<T> =
  | T
  | ((character: Character, equippedItems: Inventory["items"]) => T);
interface AttackProfile {
  attackAbility: CharacterResolvable<Ability>;
  damageDice: CharacterResolvable<Damage | number>;
  reach?: number;
  range?: { normal: number; long?: number };
}

interface SaveEffectProfile {
  saveAbility: CharacterResolvable<Ability>;
  dcAbility: CharacterResolvable<Ability>;
  damageDice: CharacterResolvable<Damage | number>;
  areaShape: ShapeName;
  areaSize: number;
}

interface BaseActionGrant {
  nameEn: string;
  nameFr: string;
  shortDescriptionEn: string | ((character: Character) => string);
  shortDescriptionFr: string | ((character: Character) => string);
  actionTime: TimeUnit;
  range?: number;
  isGranted: boolean | ((character: Character) => boolean);
  sharedResourceId?: string;
}

export type ActionGrant =
  | (BaseActionGrant & { kind: "action" })
  | (BaseActionGrant & {
      kind: "attack";
      attack: AttackProfile;
    })
  | (BaseActionGrant & {
      kind: "attack-modifier";
      appliesToAttackKind?: "melee" | "ranged" | "any";
      bonusDamage: CharacterResolvable<Damage>;
      oncePerTurn?: boolean;
    })
  | (BaseActionGrant & {
      kind: "damage";
      damage: Damage;
    })
  | (BaseActionGrant & {
      kind: "save-effect";
      saveEffect: SaveEffectProfile;
    });
