import { Character } from 'src/character/domain/character';
import { CharacterClassSelectionService } from 'src/character/application/classSelection/character-classSelection.service';
import { SpellAction } from '~dtos/enums/requests/SpellAction';
import { SpellRequest } from 'src/character/api/requests/spell-request';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { LearnSpellStrategy } from 'src/character/application/classSelection/spells/action-strategy/learn-spell.strategy';
import { RemoveSpellStrategy } from 'src/character/application/classSelection/spells/action-strategy/remove-spell.strategy';

describe('UpdateSpell Strategies', () => {
  let classSelectionService: jest.Mocked<CharacterClassSelectionService>;
  const character: Character = {} as Character;

  beforeEach(() => {
    classSelectionService = {
      learnSpell: jest.fn(),
      removeSpell: jest.fn(),
    } as unknown as jest.Mocked<CharacterClassSelectionService>;
  });

  type StrategyTestCase = {
    name: string;
    StrategyClass: new (
      classSelectionService: CharacterClassSelectionService,
    ) => {
      action: SpellAction;
      execute: (character: Character, body: SpellRequest) => void;
    };
    action: SpellAction;
    expectedMethod: keyof CharacterClassSelectionService;
    args: [Character, SpellRequest];
  };

  const cases: StrategyTestCase[] = [
    {
      name: 'LearnSpellStrategy',
      StrategyClass: LearnSpellStrategy,
      action: SpellAction.LEARN,
      expectedMethod: 'learnSpell',
      args: [
        character,
        { name: SpellName.ACID_SPLASH, edition: 2014, spellbook: false },
      ],
    },
    {
      name: 'RemoveSpellStrategy',
      StrategyClass: RemoveSpellStrategy,
      action: SpellAction.REMOVE,
      expectedMethod: 'removeSpell',
      args: [
        character,
        { name: SpellName.ACID_SPLASH, edition: 2014, spellbook: false },
      ],
    },
  ];

  describe.each(cases)(
    '$name',
    ({ StrategyClass, action, expectedMethod, args }) => {
      let strategy: InstanceType<typeof StrategyClass>;

      beforeEach(() => {
        strategy = new StrategyClass(classSelectionService);
      });

      it(`should have action = ${action}`, () => {
        expect(strategy.action).toBe(action);
      });

      it(`should delegate to abilityService.${expectedMethod}`, () => {
        strategy.execute(...args);
        expect(classSelectionService[expectedMethod]).toHaveBeenCalledWith(
          ...args,
        );
      });
    },
  );
});
