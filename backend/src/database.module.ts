import { Module, DynamicModule } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { AccountRepository } from 'src/account/domain/account-repository';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { MongoAccountRepository } from './account/infrastructure/persistence/mongo-account-repository';
import { MongoCharacterRepository } from './character/infrastructure/persistence/mongo-character-repository';
import { FirestoreModule } from './firebase/firestore.module';
import { FirestoreAccountRepository } from './account/infrastructure/persistence/firestore-account-repository';
import { FirestoreCharacterRepository } from './character/infrastructure/persistence/firestore-character-repository';
import { InventoryRepository } from './equipment/domain/inventory-repository';
import { MongoInventoryRepository } from './equipment/infrastructure/mongo-inventory-repository';
import { FirestoreInventoryRepository } from './equipment/infrastructure/firestore-inventory-repository';

const isProd = !!process.env.FUNCTION_NAME || !!process.env.FIREBASE_CONFIG;
@Module({})
export class DatabaseModule {
  static forRoot(): DynamicModule {
    const accountProvider = {
      provide: AccountRepository,
      useClass: isProd ? FirestoreAccountRepository : MongoAccountRepository,
    };

    const characterProvider = {
      provide: CharacterRepository,
      useClass: isProd
        ? FirestoreCharacterRepository
        : MongoCharacterRepository,
    };

    const inventoryProvider = {
      provide: InventoryRepository,
      useClass: isProd
        ? FirestoreInventoryRepository
        : MongoInventoryRepository,
    };

    return {
      module: DatabaseModule,
      imports: isProd ? [FirestoreModule] : [PrismaModule],
      providers: [accountProvider, characterProvider, inventoryProvider],
      exports: [accountProvider, characterProvider, inventoryProvider],
    };
  }
}
