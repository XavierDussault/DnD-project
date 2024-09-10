import { Injectable } from '@nestjs/common';
import { people_v1 } from 'googleapis';
import { Person } from 'src/organization/domain/person';

@Injectable()
export class GooglePeopleAssembler {
  constructor() {}

  toPerson(person: people_v1.Schema$Person) {
    const { displayName } = person.names.find((name) => name.metadata.primary);

    const email = person.emailAddresses.find((email) => email.metadata.primary)
      ?.value;

    return new Person(email, displayName);
  }
}
