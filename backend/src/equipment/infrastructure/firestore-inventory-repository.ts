import { Injectable } from '@nestjs/common';
import { Inventory } from '~dtos/dto/inventory';
import { FirestoreService } from 'src/firebase/firestore.service';
import {
  BaseInventoryRepository,
  InventoryBaseData,
  InventoryDbModel,
} from '../domain/base-inventory-repository';

@Injectable()
export class FirestoreInventoryRepository extends BaseInventoryRepository<InventoryDbModel> {
  constructor(private readonly firestoreService: FirestoreService) {
    super();
  }

  private get collection() {
    return this.firestoreService.db.collection('inventories');
  }

  async saveToDb(
    inventory: Inventory,
    baseData: InventoryBaseData,
  ): Promise<InventoryDbModel> {
    const setValue: InventoryDbModel = {
      id: inventory.id,
      ...baseData,
    };

    await this.collection.doc(inventory.id).set(setValue);

    return setValue;
  }

  async findOneFromDbById(id: string): Promise<InventoryDbModel | null> {
    const doc = await this.collection.doc(id).get();
    if (!doc.exists) {
      return null;
    }

    return doc.data() as InventoryDbModel;
  }

  async deleteFromDbById(id: string): Promise<void> {
    await this.collection.doc(id).delete();
  }
}
