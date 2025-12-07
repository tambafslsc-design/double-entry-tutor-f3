
import { TransactionScenario, AccountType } from '../types';

export const SCENARIOS: TransactionScenario[] = [
  {
    id: 'bryson-1',
    description: 'e.g. Bryson started a business with $20,000 cash on 1 January 2026.',
    date: 'Jan 1, 2026',
    explanation: 'Business receives Cash (Asset increases -> Debit).\nBusiness owes Capital to owner (Capital increases -> Credit).',
    debitKeyword: 'cash',
    creditKeyword: 'started a business',
    accountDebit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 1', details: 'Capital', amount: 20000 }]
    },
    accountCredit: {
      name: 'Capital',
      type: AccountType.CAPITAL,
      isDebit: false,
      entries: [{ date: 'Jan 1', details: 'Cash', amount: 20000 }]
    }
  },
  {
    id: 'trans-1',
    description: '(1) The owner commenced the business with cash of $7 000.',
    date: 'Jan 1, 2026',
    explanation: 'Business receives Cash (Asset increases -> Debit).\nOwner invests in the business (Capital increases -> Credit).',
    debitKeyword: 'cash',
    creditKeyword: 'owner commenced',
    accountDebit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 1', details: 'Capital', amount: 7000 }]
    },
    accountCredit: {
      name: 'Capital',
      type: AccountType.CAPITAL,
      isDebit: false,
      entries: [{ date: 'Jan 1', details: 'Cash', amount: 7000 }]
    }
  },
  {
    id: 'trans-2',
    description: '(2) The owner contributed furniture of $7 000.',
    date: 'Jan 2, 2026',
    explanation: 'Business receives Furniture (Asset increases -> Debit).\nOwner contributes asset (Capital increases -> Credit).',
    debitKeyword: 'furniture',
    creditKeyword: 'owner contributed',
    accountDebit: {
      name: 'Furniture',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 2', details: 'Capital', amount: 7000 }]
    },
    accountCredit: {
      name: 'Capital',
      type: AccountType.CAPITAL,
      isDebit: false,
      entries: [{ date: 'Jan 2', details: 'Furniture', amount: 7000 }]
    }
  },
  {
    id: 'trans-3',
    description: '(3) Bought machinery of $5 000 from Anson by cheque.',
    date: 'Jan 3, 2026',
    explanation: 'Business acquires Machinery (Asset increases -> Debit).\nPayment made by cheque reduces Bank (Asset decreases -> Credit).',
    debitKeyword: 'machinery',
    creditKeyword: 'cheque',
    accountDebit: {
      name: 'Machinery',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 3', details: 'Bank', amount: 5000 }]
    },
    accountCredit: {
      name: 'Bank',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 3', details: 'Machinery', amount: 5000 }]
    }
  },
  {
    id: 'trans-4',
    description: '(4) Bought equipment of $8 000 on credit from Jason.',
    date: 'Jan 4, 2026',
    explanation: 'Business acquires Equipment (Asset increases -> Debit).\nPurchase on credit creates liability to Jason (Liability increases -> Credit).',
    debitKeyword: 'equipment',
    creditKeyword: 'on credit from Jason Bought',
    accountDebit: {
      name: 'Equipment',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 4', details: 'Other payables: Jason', amount: 8000 }]
    },
    accountCredit: {
      name: 'Other payables: Jason',
      type: AccountType.LIABILITY,
      isDebit: false,
      entries: [{ date: 'Jan 4', details: 'Equipment', amount: 8000 }]
    }
  },
  {
    id: 'trans-5',
    description: '(5) Returned machinery of $2 000 to Anson, with cash refund by cheque.',
    date: 'Jan 5, 2026',
    explanation: 'Refund received by cheque increases Bank (Asset increases -> Debit).\nReturning Machinery reduces the asset (Asset decreases -> Credit).',
    debitKeyword: 'cheque',
    creditKeyword: 'machinery',
    referenceIndex: 3,
    accountDebit: {
      name: 'Bank',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 5', details: 'Machinery', amount: 2000 }]
    },
    accountCredit: {
      name: 'Machinery',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 5', details: 'Bank', amount: 2000 }]
    }
  },
  {
    id: 'trans-6',
    description: '(6) Returned equipment of $3 000 to Jason.',
    date: 'Jan 6, 2026',
    explanation: 'Returning equipment reduces the Liability to Jason (Liability decreases -> Debit).\nEquipment asset decreases (Asset decreases -> Credit).',
    debitKeyword: 'Jason',
    creditKeyword: 'equipment',
    referenceIndex: 4,
    accountDebit: {
      name: 'Other payables: Jason',
      type: AccountType.LIABILITY,
      isDebit: true,
      entries: [{ date: 'Jan 6', details: 'Equipment', amount: 3000 }]
    },
    accountCredit: {
      name: 'Equipment',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 6', details: 'Other payables: Jason', amount: 3000 }]
    }
  },
  {
    id: 'trans-7',
    description: '(7) Paid $450 to Jason in cash.',
    date: 'Jan 7, 2026',
    explanation: 'Paying Jason reduces the Liability (Liability decreases -> Debit).\nPayment reduces Bank (Asset decreases -> Credit).',
    debitKeyword: 'Jason',
    creditKeyword: 'cash',
    referenceIndex: 4,
    accountDebit: {
      name: 'Other payables: Jason',
      type: AccountType.LIABILITY,
      isDebit: true,
      entries: [{ date: 'Jan 7', details: 'Bank', amount: 450 }]
    },
    accountCredit: {
      name: 'Bank',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 7', details: 'Other payables: Jason', amount: 450 }]
    }
  },
  {
    id: 'trans-8',
    description: '(8) Sold office equipment on credit to Peter for $1 500.',
    date: 'Jan 8, 2026',
    explanation: 'Peter owes money to the business (Asset increases -> Debit).\nOffice equipment is disposed (Asset decreases -> Credit).',
    debitKeyword: 'Sold on credit to Peter',
    creditKeyword: 'office equipment',
    accountDebit: {
      name: 'Other receivables: Peter',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 8', details: 'Office equipment', amount: 1500 }]
    },
    accountCredit: {
      name: 'Office equipment',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 8', details: 'Other receivables: Peter', amount: 1500 }]
    }
  },
  {
    id: 'trans-9',
    description: '(9) Sold motor vehicles to Benson for $2 500 in cash.',
    date: 'Jan 9, 2026',
    explanation: 'Cash received (Asset increases -> Debit).\nMotor vehicles are disposed (Asset decreases -> Credit).',
    debitKeyword: 'cash',
    creditKeyword: 'motor vehicles',
    accountDebit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 9', details: 'Motor vehicles', amount: 2500 }]
    },
    accountCredit: {
      name: 'Motor vehicles',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 9', details: 'Cash', amount: 2500 }]
    }
  },
  {
    id: 'trans-10',
    description: '(10) Peter returned office equipment of $500 to the firm.',
    date: 'Jan 10, 2026',
    explanation: 'Equipment comes back (Asset increases -> Debit).\nPeter owes less (Asset decreases -> Credit).',
    debitKeyword: 'office equipment',
    creditKeyword: 'Peter',
    referenceIndex: 8,
    accountDebit: {
      name: 'Office equipment',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 10', details: 'Other receivables: Peter', amount: 500 }]
    },
    accountCredit: {
      name: 'Other receivables: Peter',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 10', details: 'Office equipment', amount: 500 }]
    }
  },
  {
    id: 'trans-11',
    description: '(11) Benson returned motor vehicles of $100 to the firm, with cash refund.',
    date: 'Jan 11, 2026',
    explanation: 'Motor vehicles come back (Asset increases -> Debit).\nCash refund paid out (Asset decreases -> Credit).',
    debitKeyword: 'motor vehicles',
    creditKeyword: 'cash',
    referenceIndex: 9,
    accountDebit: {
      name: 'Motor vehicles',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 11', details: 'Cash', amount: 100 }]
    },
    accountCredit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 11', details: 'Motor vehicles', amount: 100 }]
    }
  },
  {
    id: 'trans-12',
    description: '(12) Received $300 from Peter in cash.',
    date: 'Jan 12, 2026',
    explanation: 'Cash received (Asset increases -> Debit).\nPeter owes less (Asset decreases -> Credit).',
    debitKeyword: 'cash',
    creditKeyword: 'Peter',
    referenceIndex: 8,
    accountDebit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 12', details: 'Other receivables: Peter', amount: 300 }]
    },
    accountCredit: {
      name: 'Other receivables: Peter',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 12', details: 'Cash', amount: 300 }]
    }
  },
  {
    id: 'trans-13',
    description: '(13) Bought goods of $5 000 from Hanson by cheque.',
    date: 'Jan 13, 2026',
    explanation: 'Purchases of goods (Asset increases -> Debit).\nPayment by cheque reduces Bank (Asset decreases -> Credit).',
    debitKeyword: 'Bought goods',
    creditKeyword: 'cheque',
    accountDebit: {
      name: 'Purchases',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 13', details: 'Bank', amount: 5000 }]
    },
    accountCredit: {
      name: 'Bank',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 13', details: 'Purchases', amount: 5000 }]
    }
  },
  {
    id: 'trans-14',
    description: '(14) Bought goods of $8 000 on credit from George.',
    date: 'Jan 14, 2026',
    explanation: 'Purchases of goods (Asset increases -> Debit).\nOwe George (Liability increases -> Credit).',
    debitKeyword: 'Bought goods',
    creditKeyword: 'on credit from George',
    accountDebit: {
      name: 'Purchases',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 14', details: 'Trade payables: George', amount: 8000 }]
    },
    accountCredit: {
      name: 'Trade payables: George',
      type: AccountType.LIABILITY,
      isDebit: false,
      entries: [{ date: 'Jan 14', details: 'Purchases', amount: 8000 }]
    }
  },
  {
    id: 'trans-15',
    description: '(15) Sold goods on credit to Zachary for $1 500.',
    date: 'Jan 15, 2026',
    explanation: 'Zachary owes us (Asset increases -> Debit).\nGoods sold (Asset decreases -> Credit).',
    debitKeyword: 'Sold on credit to Zachary',
    creditKeyword: 'Sold goods',
    accountDebit: {
      name: 'Trade receivables: Zachary',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 15', details: 'Sales', amount: 1500 }]
    },
    accountCredit: {
      name: 'Sales',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 15', details: 'Trade receivables: Zachary', amount: 1500 }]
    }
  },
  {
    id: 'trans-16',
    description: '(16) Sold goods to Brian for $2 500 in cash.',
    date: 'Jan 16, 2026',
    explanation: 'Cash received (Asset increases -> Debit).\nGoods sold (Asset decreases -> Credit).',
    debitKeyword: 'cash',
    creditKeyword: 'Sold goods',
    accountDebit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 16', details: 'Sales', amount: 2500 }]
    },
    accountCredit: {
      name: 'Sales',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 16', details: 'Cash', amount: 2500 }]
    }
  },
  {
    id: 'trans-17',
    description: '(17) Returned goods of $2 000 to Hanson, with cash refund by cheque.',
    date: 'Jan 17, 2026',
    explanation: 'Refund by cheque increases Bank (Asset increases -> Debit).\nReturning goods reduces asset (Asset decreases -> Credit).',
    debitKeyword: 'cheque',
    creditKeyword: 'Returned goods',
    referenceIndex: 13,
    accountDebit: {
      name: 'Bank',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 17', details: 'Returns outwards', amount: 2000 }]
    },
    accountCredit: {
      name: 'Returns outwards',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 17', details: 'Bank', amount: 2000 }]
    }
  },
  {
    id: 'trans-18',
    description: '(18) Returned goods of $3 000 to George.',
    date: 'Jan 18, 2026',
    explanation: 'Liability to George decreases (Liability decreases -> Debit).\nReturning goods reduces asset (Asset decreases -> Credit).',
    debitKeyword: 'George',
    creditKeyword: 'Returned goods',
    referenceIndex: 14,
    accountDebit: {
      name: 'Trade payables: George',
      type: AccountType.LIABILITY,
      isDebit: true,
      entries: [{ date: 'Jan 18', details: 'Returns outwards', amount: 3000 }]
    },
    accountCredit: {
      name: 'Returns outwards',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 18', details: 'Trade payables: George', amount: 3000 }]
    }
  },
  {
    id: 'trans-19',
    description: '(19) Paid $450 to George in cash.',
    date: 'Jan 19, 2026',
    explanation: 'Liability to George decreases (Liability decreases -> Debit).\nPayment reduces Bank/Cash (Asset decreases -> Credit).',
    debitKeyword: 'George',
    creditKeyword: 'cash',
    referenceIndex: 14,
    accountDebit: {
      name: 'Trade payables: George',
      type: AccountType.LIABILITY,
      isDebit: true,
      entries: [{ date: 'Jan 19', details: 'Bank', amount: 450 }]
    },
    accountCredit: {
      name: 'Bank', // Based on the table provided in instructions (Cr Bank)
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 19', details: 'Trade payables: George', amount: 450 }]
    }
  },
  {
    id: 'trans-20',
    description: '(20) Zachary returned goods of $500 to the firm.',
    date: 'Jan 20, 2026',
    explanation: 'Goods returned to firm (Asset increases -> Debit).\nZachary owes less (Asset decreases -> Credit).',
    debitKeyword: 'returned goods',
    creditKeyword: 'Zachary',
    referenceIndex: 15,
    accountDebit: {
      name: 'Returns inwards',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 20', details: 'Trade receivables: Zachary', amount: 500 }]
    },
    accountCredit: {
      name: 'Trade receivables: Zachary',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 20', details: 'Returns inwards', amount: 500 }]
    }
  },
  {
    id: 'trans-21',
    description: '(21) Brian returned goods of $100 to the firm, with cash refund.',
    date: 'Jan 21, 2026',
    explanation: 'Goods returned to firm (Asset increases -> Debit).\nCash refund paid out (Asset decreases -> Credit).',
    debitKeyword: 'returned goods',
    creditKeyword: 'cash',
    referenceIndex: 16,
    accountDebit: {
      name: 'Returns inwards',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 21', details: 'Cash', amount: 100 }]
    },
    accountCredit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 21', details: 'Returns inwards', amount: 100 }]
    }
  },
  {
    id: 'trans-22',
    description: '(22) Received $300 from Zachary in cash.',
    date: 'Jan 22, 2026',
    explanation: 'Cash received (Asset increases -> Debit).\nZachary owes less (Asset decreases -> Credit).',
    debitKeyword: 'cash',
    creditKeyword: 'Zachary',
    referenceIndex: 15,
    accountDebit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 22', details: 'Trade receivables: Zachary', amount: 300 }]
    },
    accountCredit: {
      name: 'Trade receivables: Zachary',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 22', details: 'Cash', amount: 300 }]
    }
  },
  {
    id: 'trans-23',
    description: '(23) Deposited $2 000 cash into the business bank account.',
    date: 'Jan 23, 2026',
    explanation: 'Bank balance increases (Asset increases -> Debit).\nCash in hand decreases (Asset decreases -> Credit).',
    debitKeyword: 'bank',
    creditKeyword: 'cash',
    accountDebit: {
      name: 'Bank',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 23', details: 'Cash', amount: 2000 }]
    },
    accountCredit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 23', details: 'Bank', amount: 2000 }]
    }
  },
  {
    id: 'trans-24',
    description: '(24) Withdrew $3 000 cash from the business bank account.',
    date: 'Jan 24, 2026',
    explanation: 'Cash in hand increases (Asset increases -> Debit).\nBank balance decreases (Asset decreases -> Credit).',
    debitKeyword: 'cash',
    creditKeyword: 'bank',
    accountDebit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 24', details: 'Bank', amount: 3000 }]
    },
    accountCredit: {
      name: 'Bank',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 24', details: 'Cash', amount: 3000 }]
    }
  },
  {
    id: 'trans-25',
    description: '(25) Borrowed $5 000 from Hanson in cash.',
    date: 'Jan 25, 2026',
    explanation: 'Cash received (Asset increases -> Debit).\nLoan liability created (Liability increases -> Credit).',
    debitKeyword: 'cash',
    creditKeyword: 'Borrowed Hanson',
    accountDebit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 25', details: 'Loan from Hanson', amount: 5000 }]
    },
    accountCredit: {
      name: 'Loan from Hanson',
      type: AccountType.LIABILITY,
      isDebit: false,
      entries: [{ date: 'Jan 25', details: 'Cash', amount: 5000 }]
    }
  },
  {
    id: 'trans-26',
    description: '(26) Returned the amount owed to Hanson by cheque.',
    date: 'Jan 26, 2026',
    explanation: 'Loan liability decreases (Liability decreases -> Debit).\nBank balance decreases (Asset decreases -> Credit).',
    debitKeyword: 'Borrowed amount owed Hanson',
    creditKeyword: 'cheque',
    referenceIndex: 25,
    accountDebit: {
      name: 'Loan from Hanson',
      type: AccountType.LIABILITY,
      isDebit: true,
      entries: [{ date: 'Jan 26', details: 'Bank', amount: 5000 }]
    },
    accountCredit: {
      name: 'Bank',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 26', details: 'Loan from Hanson', amount: 5000 }]
    }
  },
  {
    id: 'trans-27',
    description: '(27) Lent $3 000 to Phoebus by cheque.',
    date: 'Jan 27, 2026',
    explanation: 'Right to receive repayment (Asset increases -> Debit).\nBank balance decreases (Asset decreases -> Credit).',
    debitKeyword: 'Lent Phoebus',
    creditKeyword: 'cheque',
    accountDebit: {
      name: 'Loan to Phoebus',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 27', details: 'Bank', amount: 3000 }]
    },
    accountCredit: {
      name: 'Bank',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 27', details: 'Loan to Phoebus', amount: 3000 }]
    }
  },
  {
    id: 'trans-28',
    description: '(28) Received $1 500 in cash from Phoebus as partial settlement of his loan.',
    date: 'Jan 28, 2026',
    explanation: 'Cash received (Asset increases -> Debit).\nLoan asset decreases (Asset decreases -> Credit).',
    debitKeyword: 'cash',
    creditKeyword: 'Phoebus loan',
    referenceIndex: 27,
    accountDebit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 28', details: 'Loan to Phoebus', amount: 1500 }]
    },
    accountCredit: {
      name: 'Loan to Phoebus',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 28', details: 'Cash', amount: 1500 }]
    }
  },
  {
    id: 'trans-29',
    description: '(29) Paid rent of $500 in cash.',
    date: 'Jan 29, 2026',
    explanation: 'Rent expense incurred, decreasing the value of the business which belongs to the owner (Capital decreases -> Debit).\nCash paid (Asset decreases -> Credit).',
    debitKeyword: 'Paid rent',
    creditKeyword: 'cash',
    accountDebit: {
      name: 'Rent',
      type: AccountType.EXPENSE,
      isDebit: true,
      entries: [{ date: 'Jan 29', details: 'Cash', amount: 500 }]
    },
    accountCredit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 29', details: 'Rent', amount: 500 }]
    }
  },
  {
    id: 'trans-30',
    description: '(30) Received rent of $700 by cheque.',
    date: 'Jan 30, 2026',
    explanation: 'Check received (Asset increases -> Debit).\nRent revenue earned, increasing the value of the business which belongs to the owner (Capital increases -> Credit).',
    debitKeyword: 'cheque', // Table says Dr Bank
    creditKeyword: 'Received rent',
    accountDebit: {
      name: 'Bank',
      type: AccountType.ASSET,
      isDebit: true,
      entries: [{ date: 'Jan 30', details: 'Rent revenue', amount: 700 }]
    },
    accountCredit: {
      name: 'Rent revenue',
      type: AccountType.REVENUE,
      isDebit: false,
      entries: [{ date: 'Jan 30', details: 'Bank', amount: 700 }]
    }
  },
  {
    id: 'trans-31',
    description: '(31) The proprietor took $5 000 cash out of the business for his own use.',
    date: 'Jan 31, 2026',
    explanation: 'Owner withdrawals (Drawings increase -> Debit).\nCash decreases (Asset decreases -> Credit).',
    debitKeyword: 'owner took for his own use',
    creditKeyword: 'cash',
    accountDebit: {
      name: 'Drawings',
      type: AccountType.CAPITAL, // Drawings reduces capital (Contra-Equity)
      isDebit: true,
      entries: [{ date: 'Jan 31', details: 'Cash', amount: 5000 }]
    },
    accountCredit: {
      name: 'Cash',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 31', details: 'Drawings', amount: 5000 }]
    }
  },
  {
    id: 'trans-32',
    description: '(32) The owner took a motor vehicle costing $4 500 from the business for his personal use.',
    date: 'Jan 31, 2026',
    explanation: 'Owner withdrawals (Drawings increase -> Debit).\nMotor vehicle asset decreases (Asset decreases -> Credit).',
    debitKeyword: 'owner took for his personal use',
    creditKeyword: 'motor vehicle',
    accountDebit: {
      name: 'Drawings',
      type: AccountType.CAPITAL,
      isDebit: true,
      entries: [{ date: 'Jan 31', details: 'Motor vehicles', amount: 4500 }]
    },
    accountCredit: {
      name: 'Motor vehicles',
      type: AccountType.ASSET,
      isDebit: false,
      entries: [{ date: 'Jan 31', details: 'Drawings', amount: 4500 }]
    }
  },
  {
    id: 'trans-33',
    description: '(33) The owner took goods costing $8 900 from the business for his private use.',
    date: 'Jan 31, 2026',
    explanation: 'Owner withdrawals (Drawings increase -> Debit).\nGoods decrease = Cancel Purchases (Asset decreases -> Credit).',
    debitKeyword: 'owner took for his private use',
    creditKeyword: 'goods',
    accountDebit: {
      name: 'Drawings',
      type: AccountType.CAPITAL,
      isDebit: true,
      entries: [{ date: 'Jan 31', details: 'Purchases', amount: 8900 }]
    },
    accountCredit: {
      name: 'Purchases',
      type: AccountType.ASSET, // Credit to expense
      isDebit: false,
      entries: [{ date: 'Jan 31', details: 'Drawings', amount: 8900 }]
    }
  }
];
