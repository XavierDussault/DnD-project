import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { initializeApp, getApps, getApp } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import firebaseConfig from './firebase-config.json';

@Injectable()
export class FirestoreService implements OnModuleInit, OnModuleDestroy {
  public db: Firestore;

  onModuleInit() {
    const app =
      getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

    this.db = getFirestore(app);
  }

  onModuleDestroy() {}
}
