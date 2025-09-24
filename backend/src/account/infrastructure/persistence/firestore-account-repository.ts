import { Injectable } from '@nestjs/common';
import { Account } from 'src/account/domain/account';
import { AccountRepository } from 'src/account/domain/account-repository';
import { FirestoreService } from 'src/firebase/firestore.service';

@Injectable()
export class FirestoreAccountRepository implements AccountRepository {
  constructor(private readonly firestoreService: FirestoreService) {}

  private get collection() {
    return this.firestoreService.db.collection('accounts');
  }

  async save(account: Account): Promise<Account> {
    try {
      await this.collection.doc(account.id).set({
        id: account.id,
        userId: account.userId,
        userName: account.userName,
        email: account.email,
        onboarded: account.onboarded,
        createdAt: account.createdAt,
      });
      return account;
    } catch (cause) {
      throw new Error('Failed to save account in Firestore', {
        cause,
      });
    }
  }

  async findByUserId(userId: string): Promise<Account> {
    const snapshot = await this.collection
      .where('userId', '==', userId)
      .limit(1)
      .get();
    if (snapshot.empty) {
      return null;
    }
    const data = snapshot.docs[0].data();
    return data as Account;
  }

  async findById(id: string): Promise<Account> {
    const doc = await this.collection.doc(id).get();
    if (!doc.exists) {
      return null;
    }
    return doc.data() as Account;
  }

  async existsForUser(email: string): Promise<boolean> {
    const snapshot = await this.collection
      .where('email', '==', email)
      .limit(1)
      .get();
    return !snapshot.empty;
  }
}
