import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import { SightType } from '~dtos/enums/sight-type';
import { findReferenceEquipment } from '~dtos/utils/equipmentUtils';
import { getTotalSights } from '~dtos/utils/sightUtils';

const createSight = (darkvision: number) => ({
  sight: {
    [SightType.BLINDSIGHT]: 0,
    [SightType.DARKVISION]: darkvision,
    [SightType.TREMORSENSE]: 0,
    [SightType.TRUESIGHT]: 0,
  },
});

describe('getTotalSights', () => {
  it('should keep the best range of each sight', () => {
    const sources = [createSight(60), createSight(120), {}];

    expect(getTotalSights(sources)).toEqual(createSight(120).sight);
  });

  it.each([
    { speciesDarkvision: 0, expected: 60 },
    { speciesDarkvision: 60, expected: 120 },
    { speciesDarkvision: 120, expected: 180 },
  ])(
    'should return $expected ft of darkvision with the Goggles of Night when the species has $speciesDarkvision ft',
    ({ speciesDarkvision, expected }) => {
      const goggles = findReferenceEquipment(EquipmentName.GOGGLES_OF_NIGHT);

      expect(
        getTotalSights([createSight(speciesDarkvision), goggles ?? {}]),
      ).toEqual(createSight(expected).sight);
    },
  );
});
