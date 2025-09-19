import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { apps, firestore, initializeApp } from 'firebase-admin';
import { Firestore } from '@google-cloud/firestore';
import firebaseConfig from './firebase-config.json';

@Injectable()
export class FirestoreService implements OnModuleInit, OnModuleDestroy {
  public db: Firestore;

  onModuleInit() {
    const application = !apps.length ? initializeApp(firebaseConfig) : apps[0];

    this.db = firestore(application);
  }

  onModuleDestroy() {}
}
