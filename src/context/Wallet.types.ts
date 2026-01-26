/**
 * Possible states of a money transfer.
 * Using a union type prevents invalid values.
 */
export type TransferStatus = "SUCCESS" | "FAILED" | "PENDING";

/**
 * Supported transfer channels.
 * This is UI + domain knowledge combined.
 */
export type TransferChannel = "Mobile" | "Web";

/**
 * A person or entity the user can send money to.
 */
export type Beneficiary = {
  id: string;
  name: string;
  account: string; // masked in UI, raw in data
  bank?: string;
};

/**
 * A single money transfer record.
 * IMPORTANT:
 * - We store beneficiary snapshots (name/account)
 * - This avoids historical corruption if beneficiary changes later
 */
export type Transaction = {
  id: string;
  createdAt: string; // ISO string
  beneficiaryId: string;

  beneficiaryNameSnapshot: string;
  beneficiaryAccountSnapshot: string;

  amount: number;
  currency: "AED";
  channel: TransferChannel;
  status: TransferStatus;

  note?: string;
};

/**
 * Wallet application state.
 * This is what Context / Reducer will manage.
 */
export type WalletState = {
  balance: number;
  currency: "AED";
  balanceHidden: boolean;

  beneficiaries: Beneficiary[];
  transactions: Transaction[];

  loading: {
    transactions: boolean;
    transfer: boolean;
    beneficiaries: boolean;
  };


  error: string | null;
};
