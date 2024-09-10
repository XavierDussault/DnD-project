import { DomainError } from './domain-error';

export interface ExpectableError extends DomainError {
  readonly cause: undefined;
}

export function isExpectable(e: unknown): e is ExpectableError {
  return e instanceof Error && !e.cause;
}
