import { Injectable } from '@nestjs/common';
import { DocumentData } from 'firebase-admin/firestore';
import {
  BaseCharacterRepository,
  CharacterBaseData,
} from 'src/character/domain/base-character-repository';
import { Character } from 'src/character/domain/character';
import { FirestoreService } from 'src/firebase/firestore.service';

@Injectable()
export class FirestoreCharacterRepository extends BaseCharacterRepository<DocumentData> {
  constructor(private readonly firestoreService: FirestoreService) {
    super();
  }

  private get collection() {
    return this.firestoreService.db.collection('characters');
  }

  async saveToDb(character: Character, baseData: CharacterBaseData) {
    const setValue = {
      ...character,
      ...baseData,
      id: character.id,
      accountId: character.accountId,
    };

    this.collection.doc(character.id).set(setValue);

    return setValue;
  }

  async findManyFromDbByAccountId(accountId: string) {
    const snapshot = await this.collection
      .where('accountId', '==', accountId)
      .get();
    return snapshot.docs.map((doc) => doc.data());
  }

  async findOneFromDbById(id: string) {
    const doc = await this.collection.doc(id).get();
    return doc.exists ? doc.data() : null;
  }

  async deleteFromDbById(id: string) {
    await this.collection.doc(id).delete();
  }
}
