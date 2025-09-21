import {
  ArgumentsHost,
  Catch,
  HttpException,
  HttpStatus,
  Inject,
} from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import * as createServerError from 'http-errors';
import { RequestLogger } from 'src/logging';
import { DomainError, Status } from '../domain/domain-error';
import { isExpectable } from '../domain/expectable-error';
import ExpectedException from '~dtos/exceptions/expected-exception';

type HttpError = createServerError.HttpError;

const codeByStatus = {
  [Status.Invalid]: HttpStatus.BAD_REQUEST,
  [Status.Forbidden]: HttpStatus.FORBIDDEN,
  [Status.NotFound]: HttpStatus.NOT_FOUND,
  [Status.Accepted]: HttpStatus.ACCEPTED,
  [undefined as string]: HttpStatus.BAD_GATEWAY,
} as const satisfies Record<Status, HttpStatus>;

@Catch(Object)
export class AppExceptionFilter extends BaseExceptionFilter<object> {
  @Inject()
  private readonly logger: RequestLogger;

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore: we must override private static logger of BaseExceptionFilter
  protected requestLogger = (BaseExceptionFilter.logger = {
    error: (error: HttpError, details?: object) => {
      this.logger.error(error, details);
    },
  });

  override catch(exception: object, host: ArgumentsHost): void {
    const status = codeByStatus[(exception as DomainError).status];
    if (status) {
      Reflect.deleteProperty(exception, 'status');
      Reflect.setPrototypeOf(
        exception,
        isExpectable(exception) && status < 500
          ? new HttpException(
              {
                message: exception.message,
                error: exception.constructor.name,
              } satisfies ExpectedException,
              status,
            )
          : createServerError(status),
      );
    }

    super.catch(exception, host);
  }

  override isExceptionObject(_error: Error): _error is Error {
    return false;
  }
}
