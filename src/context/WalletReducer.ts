import type {
  WalletState,
  Transaction,
  Beneficiary,
  TransferStatus,
} from "./Wallet.types";

/**
 * All possible events that can change wallet state.
 * Each action represents something that happened in the system.
 */
export type WalletAction =
  | { type: "TOGGLE_BALANCE_VISIBILITY" }
  | { type: "LOAD_TRANSACTIONS_START" }
  | { type: "LOAD_TRANSACTIONS_SUCCESS"; payload: Transaction[] }
  | { type: "LOAD_TRANSACTIONS_ERROR"; payload: string }
  | { type: "LOAD_BENEFICIARIES_START" }
  | { type: "LOAD_BENEFICIARIES_SUCCESS"; payload: Beneficiary[] }
  | { type: "LOAD_BENEFICIARIES_ERROR"; payload: string }
  | { type: "ADD_TRANSACTION"; payload: Transaction }
  | { type: "ADD_BENEFICIARY"; payload: Beneficiary }
  | { type: "TRANSFER_START" }
  | { type: "TRANSFER_ERROR"; payload: string }
  | { type: "TRANSFER_FINISH" }
  | { type: "CLEAR_ERROR" };

/**
 * Initial state is the default "starting snapshot" of the app.
 * It must satisfy the WalletState type exactly.
 */
export const initialWalletState: WalletState = {
  balance: 1250,
  currency: "AED",
  balanceHidden: true,

  beneficiaries: [],
  transactions: [],

  loading: {
    transactions: false,
    transfer: false,
    beneficiaries: false,
  },

  error: null,
};

/**
 * Business rule:
 * Subtract balance when a transfer is SUCCESS or PENDING.
 * (Never subtract on FAILED.)
 */
function shouldSubtractBalance(status: TransferStatus) {
  return status === "SUCCESS" || status === "PENDING";
}

/**
 * Reducer: computes next state from current state + action.
 * Must be PURE: no side effects, no mutation.
 */
export function walletReducer(
  state: WalletState,
  action: WalletAction
): WalletState {
  switch (action.type) {
    case "TOGGLE_BALANCE_VISIBILITY": {
      return {
        ...state,
        balanceHidden: !state.balanceHidden,
      };
    }

    case "LOAD_TRANSACTIONS_START": {
      return {
        ...state,
        loading: { ...state.loading, transactions: true },
        error: null, // clear old errors on retry
      };
    }

    case "LOAD_TRANSACTIONS_SUCCESS": {
      return {
        ...state,
        loading: { ...state.loading, transactions: false },
        transactions: action.payload,
        error: null,
      };
    }

    case "LOAD_TRANSACTIONS_ERROR": {
      return {
        ...state,
        loading: { ...state.loading, transactions: false },
        error: action.payload,
      };
    }

    case "LOAD_BENEFICIARIES_START": {
      return {
        ...state,
        loading: { ...state.loading, beneficiaries: true },
        error: null,
      };
    }

    case "LOAD_BENEFICIARIES_SUCCESS": {
      return {
        ...state,
        loading: { ...state.loading, beneficiaries: false },
        beneficiaries: action.payload,
        error: null,
      };
    }

    case "LOAD_BENEFICIARIES_ERROR": {
      return {
        ...state,
        loading: { ...state.loading, beneficiaries: false },
        error: action.payload,
      };
    }

    case "ADD_BENEFICIARY": {
      return {
        ...state,
        beneficiaries: [action.payload, ...state.beneficiaries],
      };
    }

    case "ADD_TRANSACTION": {
      const tx = action.payload;

      const nextBalance = shouldSubtractBalance(tx.status)
        ? state.balance - tx.amount
        : state.balance;

      return {
        ...state,
        balance: nextBalance,
        transactions: [tx, ...state.transactions],
      };
    }

    case "CLEAR_ERROR": {
      return {
        ...state,
        error: null,
      };
    }

    case "TRANSFER_START": {
      return {
        ...state,
        loading: { ...state.loading, transfer: true },
        error: null,
      };
    }

    case "TRANSFER_ERROR": {
      return {
        ...state,
        loading: { ...state.loading, transfer: false },
        error: action.payload,
      };
    }

    case "TRANSFER_FINISH": {
      return {
        ...state,
        loading: { ...state.loading, transfer: false },
      };
    }

    default: {
      // If you ever add a new action and forget to handle it, TypeScript can help.
      // const _exhaustive: never = action;
      return state;
    }
  }
}
