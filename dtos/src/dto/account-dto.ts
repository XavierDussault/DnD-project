export interface Account {
  readonly id: string;
  readonly userId: string;
  readonly userName: string;
  readonly email: string;
  readonly onboarded: boolean;
  readonly createdAt?: Date;
}
