import { Module } from '@nestjs/common';
import { ExternalAuthModule } from 'src/auth/external-auth.module';
import { PeopleRepository } from './domain/people-repository';
import { GooglePeopleAssembler } from './infrastructure/assemblers/google-people-assembler';
import { GooglePeopleRepository } from './infrastructure/persistence/google-people-repository';
import { DatabaseModule } from 'src/database.module';

@Module({
  imports: [ExternalAuthModule, DatabaseModule.forRoot()],
  providers: [
    {
      provide: PeopleRepository,
      useClass: GooglePeopleRepository,
    },

    GooglePeopleRepository,
    GooglePeopleAssembler,
  ],
  controllers: [],
  exports: [PeopleRepository, GooglePeopleRepository, GooglePeopleAssembler],
})
export class OrganizationModule {}
