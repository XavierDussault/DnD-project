import {
  ConsoleLogger,
  Inject,
  Injectable,
  Logger,
  Optional,
  Scope,
  type LogLevel,
  type LoggerService,
} from '@nestjs/common';
import { isString } from '@nestjs/common/utils/shared.utils';
import { INQUIRER } from '@nestjs/core';
import { Request } from 'express';
import { CLS_REQ } from 'nestjs-cls';
import { CloudConfig } from './config/cloud.config';
import { AuthUser } from './auth/domain/auth-user';

type GCPLogLevel =
  | 'DEFAULT'
  | 'DEBUG'
  | 'INFO'
  | 'NOTICE'
  | 'WARNING'
  | 'ERROR'
  | 'CRITICAL'
  | 'ALERT'
  | 'EMERGENCY';

const GCPLogLevelsByNestLogLevel: Record<LogLevel, GCPLogLevel> = {
  verbose: 'DEBUG',
  debug: 'DEBUG',
  log: 'INFO',
  warn: 'WARNING',
  error: 'ERROR',
  fatal: 'CRITICAL',
} as const;

const logLevels = Object.keys(GCPLogLevelsByNestLogLevel) as LogLevel[];
export const minLevel = (level?: LogLevel) => {
  return logLevels.slice((logLevels.indexOf(level) + 1 || 1) - 1);
};

type Message = object | string;

@Injectable()
export class GCPLogger extends ConsoleLogger {
  private readonly projectId: string;

  constructor(
    @Inject(CloudConfig) { gcpProject }: CloudConfig,
    @Inject(CLS_REQ) private readonly request: Request,
    @Optional() logLevel: LogLevel = 'log',
    @Optional() context?: string,
  ) {
    super(context, { logLevels: minLevel(logLevel), timestamp: false });
    this.projectId = gcpProject;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  override error(...params: [...any, string?, string?]): void {
    if (this.isLevelEnabled('error')) {
      const {
        messages: [message, ...details],
        context,
        stack,
      } = this.extractErrorContext(params);

      this.printMessages(
        [{ message, stack_trace: stack }, ...details],
        context,
        'error',
      );
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private extractErrorContext(messages: [...any, string?, string?]): {
    messages: Message[];
    context?: string;
    stack?: string;
  } {
    return (
      this['getContextAndStackAndMessagesToPrint']?.(messages) || { messages }
    );
  }

  protected override printMessages(
    [message, ...details]: Message[],
    context: string,
    logLevel?: LogLevel,
    _writeStreamType?: 'stdout' | 'stderr',
  ): void {
    const traceId = this.request.get?.('X-Cloud-Trace-Context');

    // eslint-disable-next-line no-console
    console.log(
      JSON.stringify(
        Object.assign(
          isString(message) || Array.isArray(message) ? { message } : message,
          details.length && { details },
          { severity: GCPLogLevelsByNestLogLevel[logLevel] || 'DEFAULT' },
          traceId && {
            'logging.googleapis.com/trace': `projects/${this.projectId}/traces/${traceId}`,
          },
          { 'logging.googleapis.com/sourceLocation': { file: context } },
        ),
      ),
    );
  }
}

@Injectable({ scope: Scope.TRANSIENT })
export class RequestLogger implements LoggerService {
  private readonly context: string;

  constructor(
    @Inject(CLS_REQ) readonly request: Request,
    @Inject(AuthUser) readonly user: AuthUser,
    @Inject(INQUIRER) inquirer: object,
  ) {
    this.context = inquirer.constructor.name;
  }

  verbose(message: string, details?: object) {
    Logger.verbose(
      this.toMessage(message, details),
      this.request.headers,
      this.context,
    );
  }

  log(message: string, details?: object) {
    Logger.log(this.toMessage(message, details), this.context);
  }

  warn(message: string, details?: object) {
    Logger.warn(this.toMessage(message, details), this.context);
  }

  private toJsonError(error: object): object {
    const replacer = Object.getOwnPropertyNames(error);

    return replacer.reduce(
      (json, p) => {
        if (error[p] instanceof Error) {
          return Object.assign(json, { [p]: this.toJsonError(error[p]) });
        }

        return p === 'stack' ? json : Object.assign(json, { [p]: error[p] });
      },
      error?.constructor ? { name: error.constructor.name } : {},
    );
  }

  error(error: string | Error, details?: object) {
    if (isString(error)) {
      Logger.error(this.toMessage(error, details), this.context);
    } else {
      Logger.error(
        this.toMessage(`${error.name}: ${error.message || 'see log json'}`, {
          error: this.toJsonError(error),
          details,
        }),
        error.stack,
        this.context,
      );
    }
  }

  private toMessage(message: string, details?: object): Message {
    return details || this.user?.uid
      ? { message, user: this.user?.uid, ...details }
      : message;
  }
}
