import { DynamicModule, Module } from '@nestjs/common';
import { AccountRepository } from 'src/account/domain/account-repository';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { PrismaModule } from 'src/prisma/prisma.module';
import { FirestoreAccountRepository } from './account/infrastructure/persistence/firestore-account-repository';
import { MongoAccountRepository } from './account/infrastructure/persistence/mongo-account-repository';
import { FirestoreCharacterRepository } from './character/infrastructure/persistence/firestore-character-repository';
import { MongoCharacterRepository } from './character/infrastructure/persistence/mongo-character-repository';
import { CharacterSheetRepository } from './characterSheet/domain/characterSheet.repository';
import { FirestoreCharacterSheetRepository } from './characterSheet/infrastructure/persistence/firestore-characterSheet.repository';
import { MongoCharacterSheetRepository } from './characterSheet/infrastructure/persistence/mongo-characterSheet.repository';
import { InventoryRepository } from './equipment/domain/inventory-repository';
import { FirestoreInventoryRepository } from './equipment/infrastructure/firestore-inventory-repository';
import { MongoInventoryRepository } from './equipment/infrastructure/mongo-inventory-repository';
import { FirestoreModule } from './firebase/firestore.module';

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


    const characterSheetProvider = {
      provide: CharacterSheetRepository,
      useClass: isProd
        ? FirestoreCharacterSheetRepository
        : MongoCharacterSheetRepository,
    };

    return {
      module: DatabaseModule,
      imports: isProd ? [FirestoreModule] : [PrismaModule],
      providers: [accountProvider, characterProvider, inventoryProvider, characterSheetProvider],
      exports: [accountProvider, characterProvider, inventoryProvider, characterSheetProvider],
    };
  }
}
