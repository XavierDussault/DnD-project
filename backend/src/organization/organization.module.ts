import { Module } from '@nestjs/common';
import { ExternalAuthModule } from 'src/auth/external-auth.module';
import { FindAccountModule } from '../account/find-account.module';
import { PeopleRepository } from './domain/people-repository';
import { GooglePeopleAssembler } from './infrastructure/assemblers/google-people-assembler';
import { GooglePeopleRepository } from './infrastructure/persistence/google-people-repository';

@Module({
  imports: [ExternalAuthModule, FindAccountModule],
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
