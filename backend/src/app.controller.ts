import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { RequestLogger } from './logging';

@Controller()
export class AppController {
  @Inject()
  private readonly logger: RequestLogger;

  constructor(private readonly appService: AppService) {}
  @Get()
  getHello() {
    return this.appService.getHello();
  }

  @Get('logs')
  logs() {
    {
      const cause = new Error('I am the cause');
      this.logger.error(new Error('Wrapper Error1', { cause }), {
        causeAsDetail: cause,
      });
    }
    {
      const cause = new Error('deep cause', {
        cause: new Error('inner 2', { cause: new Error('inner 3') }),
      });
      this.logger.error(new Error('Wrapper deep Error', { cause }), {
        causeAsDetails: cause,
      });
    }
    {
      const cause = 42;
      this.logger.error(new Error('Wrapper Error2', { cause }), {
        causeAsDetails: cause,
      });
    }
    {
      const cause = { cc2: 42, ccc: { cc1: 41, cc3: { c: 11 } } };
      this.logger.error(new Error('Wrapper Error3', { cause }), {
        causeAsDetails: cause,
      });
    }
  }
}
