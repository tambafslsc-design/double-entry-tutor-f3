
export enum AccountType {
  ASSET = 'Asset',
  LIABILITY = 'Liability',
  CAPITAL = 'Capital',
  REVENUE = 'Revenue',
  EXPENSE = 'Expense'
}

export interface TAccountEntry {
  date: string;
  details: string; // The *other* account name usually
  amount: number;
}

export interface AccountData {
  name: string;
  type: AccountType;
  isDebit: boolean; // Is this the account being debited in this specific transaction?
  entries: TAccountEntry[];
}

export interface TransactionScenario {
  id: string;
  description: string;
  date: string;
  explanation: string;
  debitKeyword?: string;
  creditKeyword?: string;
  referenceIndex?: number; // Index in the scenarios array of the referenced transaction
  accountDebit: AccountData;
  accountCredit: AccountData;
}

export enum LessonStep {
  ANALYSIS = 1, // Steps 1A, 1B combined
  RECORD = 2    // Step 2
}
