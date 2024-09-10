import { Inject, Injectable } from '@nestjs/common';
import { google, people_v1 } from 'googleapis';
import { OauthCredential } from 'src/auth/domain/oauth-credential';
import { GoogleOAuth2 } from 'src/auth/infrastructure/google-oauth2';
import { UnavailableServiceException } from 'src/errors/infrastructure/unavailable-service-exception';
import { RequestLogger } from 'src/logging';
import { PeopleRepository } from 'src/organization/domain/people-repository';
import { GooglePeopleAssembler } from '../assemblers/google-people-assembler';

@Injectable()
export class GooglePeopleRepository implements PeopleRepository {
  private static readonly FIELDS = 'emailAddresses,names';

  @Inject()
  private readonly logger: RequestLogger;

  constructor(
    private readonly googleOauth2: GoogleOAuth2,
    private readonly googlePeopleAssembler: GooglePeopleAssembler,
  ) {}

  async findMyAccount(credentials: OauthCredential) {
    const auth = this.googleOauth2.getAuthorizedClient(credentials);

    const { people } = google.people({ version: 'v1', auth });

    const params: people_v1.Params$Resource$People$Get = {
      resourceName: 'people/me',
      personFields: GooglePeopleRepository.FIELDS,
    };

    try {
      this.logger.log('Listing Google People', { params });
      const { data } = await people.get(params);

      return this.googlePeopleAssembler.toPerson(data);
    } catch (cause) {
      throw new UnavailableServiceException('Failed to list people', cause);
    }
  }
}
