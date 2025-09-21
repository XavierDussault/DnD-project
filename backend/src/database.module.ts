import { Module, DynamicModule } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { AccountRepository } from 'src/account/domain/account-repository';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { MongoAccountRepository } from './account/infrastructure/persistence/mongo-account-repository';
import { MongoCharacterRepository } from './character/infrastructure/persistence/mongo-character-repository';
import { FirestoreModule } from './firebase/firestore.module';
import { FirestoreAccountRepository } from './account/infrastructure/persistence/firestore-account-repository';
import { FirestoreCharacterRepository } from './character/infrastructure/persistence/firestore-character-repository';

@Module({})
export class DatabaseModule {
  static forRoot(): DynamicModule {
    const useFirestore = process.env.USE_FIRESTORE === 'true';

    const accountProvider = {
      provide: AccountRepository,
      useClass: useFirestore
        ? FirestoreAccountRepository
        : MongoAccountRepository,
    };

    const characterProvider = {
      provide: CharacterRepository,
      useClass: useFirestore
        ? FirestoreCharacterRepository
        : MongoCharacterRepository,
    };

    return {
      module: DatabaseModule,
      imports: useFirestore ? [FirestoreModule] : [PrismaModule],
      providers: [accountProvider, characterProvider],
      exports: [accountProvider, characterProvider],
    };
  }
}
