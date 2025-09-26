import { DomainError } from './domain-error';

export interface ExpectableError extends DomainError {
  readonly cause: undefined;
}

export function isExpectable(e: unknown): e is DomainError {
  return e instanceof Error && 'status' in e;
}
