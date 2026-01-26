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
  loadBeneficiariesStart: () => void;
  loadBeneficiariesSuccess: (list: Beneficiary[]) => void;
  loadBeneficiariesError: (message: string) => void;

  // High-level async actions (what UI will call)
  loadTransactions: () => Promise<void>;
  loadBeneficiaries: () => Promise<void>;
  sendTransfer: (input: TransferInput) => Promise<void>;

  clearError: () => void;
};

type TransferInput = {
  beneficiaryId: string;
  amount: number;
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
  const toggleBalanceVisibility = useCallback(() => {
    dispatch({ type: "TOGGLE_BALANCE_VISIBILITY" });
  }, []);

  const addBeneficiary = useCallback((b: Beneficiary) => {
    dispatch({ type: "ADD_BENEFICIARY", payload: b });
  }, []);

  const addTransaction = useCallback((tx: Transaction) => {
    dispatch({ type: "ADD_TRANSACTION", payload: tx });
  }, []);

  const loadTransactionsStart = useCallback(() => {
    dispatch({ type: "LOAD_TRANSACTIONS_START" });
  }, []);

  const loadTransactionsSuccess = useCallback((txs: Transaction[]) => {
    dispatch({ type: "LOAD_TRANSACTIONS_SUCCESS", payload: txs });
  }, []);

  const loadTransactionsError = useCallback((message: string) => {
    dispatch({ type: "LOAD_TRANSACTIONS_ERROR", payload: message });
  }, []);

  const loadBeneficiariesStart = useCallback(() => {
    dispatch({ type: "LOAD_BENEFICIARIES_START" });
  }, []);

  const loadBeneficiariesSuccess = useCallback((list: Beneficiary[]) => {
    dispatch({ type: "LOAD_BENEFICIARIES_SUCCESS", payload: list });
  }, []);

  const loadBeneficiariesError = useCallback((message: string) => {
    dispatch({ type: "LOAD_BENEFICIARIES_ERROR", payload: message });
  }, []);

  /**
   * High-level async action:
   * - toggles loading state
   * - fetches from service
   * - dispatches success or error
   *
   * NOTE: Dispatching directly keeps the function stable and avoids dependency loops.
   */
  const loadTransactions = useCallback(async () => {
    loadTransactionsStart();

    try {
      const txs = await walletApi.fetchTransactions();
      loadTransactionsSuccess(txs);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected error.";
      loadTransactionsError(message);
    }
  }, [loadTransactionsError, loadTransactionsStart, loadTransactionsSuccess]);

  const loadBeneficiaries = useCallback(async () => {
    loadBeneficiariesStart();

    try {
      const list = await walletApi.fetchBeneficiaries();
      loadBeneficiariesSuccess(list);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected error.";
      loadBeneficiariesError(message);
    }
  }, [loadBeneficiariesError, loadBeneficiariesStart, loadBeneficiariesSuccess]);

  /**
   * High-level async action:
   * - sets transfer loading
   * - calls mock API
   * - adds transaction (balance rule applies in reducer on SUCCESS + PENDING)
   * - finishes loading or records error
   */
  const sendTransfer = useCallback(
    async (input: TransferInput) => {
      dispatch({ type: "TRANSFER_START" });

      try {
        const result = await walletApi.sendTransfer(input);

        // Add transaction (this will also update balance according to your rule)
        addTransaction(result.transaction);

        dispatch({ type: "TRANSFER_FINISH" });
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unexpected error.";
        dispatch({
          type: "TRANSFER_ERROR",
          payload: message,
        });
      }
    },
    [addTransaction]
  );

  const clearError = useCallback(() => {
    dispatch({ type: "CLEAR_ERROR" });
  }, []);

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
      loadBeneficiariesStart,
      loadBeneficiariesSuccess,
      loadBeneficiariesError,
      loadTransactions,
      loadBeneficiaries,
      sendTransfer,
      clearError,
    }),
    [
      state,
      toggleBalanceVisibility,
      addBeneficiary,
      addTransaction,
      loadTransactionsStart,
      loadTransactionsSuccess,
      loadTransactionsError,
      loadBeneficiariesStart,
      loadBeneficiariesSuccess,
      loadBeneficiariesError,
      loadTransactions,
      loadBeneficiaries,
      sendTransfer,
      clearError,
    ]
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
