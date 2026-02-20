import { DomainError, Status } from 'src/errors/domain/domain-error';

export class InventoryNotFoundException extends Error implements DomainError {
  readonly status = Status.NotFound;
  readonly message = 'Inventory not found';
}
