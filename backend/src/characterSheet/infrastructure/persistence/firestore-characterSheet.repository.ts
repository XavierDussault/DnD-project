import { Injectable } from '@nestjs/common';
import { DocumentData } from 'firebase-admin/firestore';
import { BaseCharacterSheetRepository } from 'src/characterSheet/domain/base-characterSheet.repository';
import { CharacterSheet } from 'src/characterSheet/domain/characterSheet';
import { FirestoreService } from 'src/firebase/firestore.service';

@Injectable()
export class FirestoreCharacterSheetRepository extends BaseCharacterSheetRepository<DocumentData> {
  constructor(private readonly firestoreService: FirestoreService) {
    super();
  }

  private get collection() {
    return this.firestoreService.db.collection('characterSheets');
  }

  async saveToDb(characterSheet: CharacterSheet) {
    const setValue = {
      ...characterSheet,
      id: characterSheet.id,
    };

    this.collection.doc(characterSheet.id).set(setValue);

    return setValue;
  }

  async findOneFromDbById(id: string) {
    const doc = await this.collection.doc(id).get();
    return doc.exists ? doc.data() : null;
  }
}
