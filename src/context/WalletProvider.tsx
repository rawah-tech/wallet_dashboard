import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
} from "react";
import type { WalletState, Transaction, Beneficiary } from "./Wallet.types";
import { walletReducer, initialWalletState } from "./WalletReducer";
import * as walletApi from "../services/wallet.api.mock";

/**
 * This is the "public API" of your wallet context.
 * Anything not listed here is private to the provider.
 */
type WalletContextValue = {
  state: WalletState;

  // UI actions
  toggleBalanceVisibility: () => void;

  // Domain actions
  addBeneficiary: (b: Beneficiary) => void;
  addTransaction: (tx: Transaction) => void;

  // Async flow helpers (reducer events)
  loadTransactionsStart: () => void;
  loadTransactionsSuccess: (txs: Transaction[]) => void;
  loadTransactionsError: (message: string) => void;

  // High-level async actions (what UI will call)
  loadTransactions: () => Promise<void>;
  sendTransfer: (input: { beneficiaryId: string; amount: number }) => Promise<void>;

  clearError: () => void;
};

// Create the context (starts undefined so we can detect missing provider usage)
const WalletContext = createContext<WalletContextValue | undefined>(undefined);

/**
 * Provider: wraps part of the app that needs wallet state.
 */
export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(walletReducer, initialWalletState);

  /**
   * Action wrappers:
   * We expose functions so UI doesn't dispatch raw action objects everywhere.
   * This keeps code readable and consistent.
   */
  const toggleBalanceVisibility = () => {
    dispatch({ type: "TOGGLE_BALANCE_VISIBILITY" });
  };

  const addBeneficiary = (b: Beneficiary) => {
    dispatch({ type: "ADD_BENEFICIARY", payload: b });
  };

  const addTransaction = (tx: Transaction) => {
    dispatch({ type: "ADD_TRANSACTION", payload: tx });
  };

  const loadTransactionsStart = () => {
    dispatch({ type: "LOAD_TRANSACTIONS_START" });
  };

  const loadTransactionsSuccess = (txs: Transaction[]) => {
    dispatch({ type: "LOAD_TRANSACTIONS_SUCCESS", payload: txs });
  };

  const loadTransactionsError = (message: string) => {
    dispatch({ type: "LOAD_TRANSACTIONS_ERROR", payload: message });
  };

  /**
   * High-level async action:
   * - toggles loading state
   * - fetches from service
   * - dispatches success or error
   *
   * NOTE: Dispatching directly keeps the function stable and avoids dependency loops.
   */
  const loadTransactions = useCallback(async () => {
    dispatch({ type: "LOAD_TRANSACTIONS_START" });

    try {
      const txs = await walletApi.fetchTransactions();
      dispatch({ type: "LOAD_TRANSACTIONS_SUCCESS", payload: txs });
    } catch (err) {
      dispatch({
        type: "LOAD_TRANSACTIONS_ERROR",
        payload: (err as Error).message,
      });
    }
  }, []);

  /**
   * High-level async action:
   * - sets transfer loading
   * - calls mock API
   * - adds transaction (balance rule applies in reducer on SUCCESS + PENDING)
   * - finishes loading or records error
   */
  const sendTransfer = useCallback(
    async (input: { beneficiaryId: string; amount: number }) => {
      dispatch({ type: "TRANSFER_START" });

      try {
        const result = await walletApi.sendTransfer(input);

        // Add transaction (this will also update balance according to your rule)
        dispatch({ type: "ADD_TRANSACTION", payload: result.transaction });

        dispatch({ type: "TRANSFER_FINISH" });
      } catch (err) {
        dispatch({
          type: "TRANSFER_ERROR",
          payload: (err as Error).message,
        });
      }
    },
    []
  );

  const clearError = () => {
    dispatch({ type: "CLEAR_ERROR" });
  };

  /**
   * useMemo prevents unnecessary re-renders in consumers.
   * We return a stable object reference unless dependencies change.
   */
  const value = useMemo<WalletContextValue>(
    () => ({
      state,
      toggleBalanceVisibility,
      addBeneficiary,
      addTransaction,
      loadTransactionsStart,
      loadTransactionsSuccess,
      loadTransactionsError,
      loadTransactions,
      sendTransfer,
      clearError,
    }),
    [state, loadTransactions, sendTransfer]
  );

  return (
    <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
  );
}

/**
 * Custom hook for reading wallet context safely.
 * If a component uses this outside WalletProvider, we throw a helpful error.
 */
export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) {
    throw new Error("useWallet must be used inside <WalletProvider>.");
  }
  return ctx;
}
