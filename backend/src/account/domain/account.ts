export interface Account {
  readonly id: string;
  readonly userId: string;
  userName: string;
  readonly email: string;
  onboarded: boolean;
  readonly createdAt?: Date;
}
