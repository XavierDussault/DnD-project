import { OauthCredential } from 'src/auth/domain/oauth-credential';
import { Person } from './person';

export const PeopleRepository = Symbol('PeopleRepository');

export interface PeopleRepository {
  findMyAccount(credentials: OauthCredential): Promise<Person>;
}
