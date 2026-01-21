import { useMemo, useState } from "react";
import Button from "../../../ui/common/Button";
import Card from "../../../ui/common/Card";
import { useWallet } from "../../../context/WalletProvider";

/**
 * Why local state here?
 * - Form inputs are temporary UI state
 * - They don't belong in global wallet state
 */
export default function TransferForm() {
  const { state, sendTransfer, clearError } = useWallet();

  // Local form state (temporary)
  const [beneficiaryId, setBeneficiaryId] = useState("");
  const [amount, setAmount] = useState<string>("");
  const [note, setNote] = useState("");

  // Derived state (computed from existing state)
  const isSending = state.loading.transfer;

  const amountNumber = useMemo(() => {
    const n = Number(amount);
    return Number.isFinite(n) ? n : 0;
  }, [amount]);

  const canSubmit =
    !isSending &&
    beneficiaryId.length > 0 &&
    amount.trim().length > 0 &&
    amountNumber > 0;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (!canSubmit) return;

    await sendTransfer({
      beneficiaryId,
      amount: amountNumber,
    });

    // UX choice: if successful (no error), reset the form
    // We can't 100% know success here unless we also return status;
    // but we can reset when there is no error after await.
    // (This is good enough for mock app; later we can improve.)
    if (!state.error) {
      setAmount("");
      setNote("");
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {/* Beneficiary */}
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Beneficiary
        </label>
        <select
          className="w-full rounded-xl bg-white px-3 py-2 text-sm ring-1 ring-gray-200/70 focus:outline-none focus:ring-2 focus:ring-gray-300"
          value={beneficiaryId}
          onChange={(e) => setBeneficiaryId(e.target.value)}
          disabled={isSending}
        >
          <option value="">Select beneficiary…</option>
          {state.beneficiaries.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name} ({b.account})
            </option>
          ))}
        </select>
        <div className="mt-1 text-xs text-gray-500">
          {state.beneficiaries.length === 0
            ? "No beneficiaries loaded yet (we’ll load them next)."
            : "Choose who you want to send money to."}
        </div>
      </div>

      {/* Amount */}
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Amount (AED)
        </label>
        <input
          className="w-full rounded-xl bg-white px-3 py-2 text-sm ring-1 ring-gray-200/70 focus:outline-none focus:ring-2 focus:ring-gray-300"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="e.g. 100"
          inputMode="decimal"
          disabled={isSending}
        />
        <div className="mt-1 text-xs text-gray-500">
          Must be greater than 0.
        </div>
      </div>

      {/* Note */}
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Note (optional)
        </label>
        <input
          className="w-full rounded-xl bg-white px-3 py-2 text-sm ring-1 ring-gray-200/70 focus:outline-none focus:ring-2 focus:ring-gray-300"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Message to beneficiary…"
          disabled={isSending}
        />
      </div>

      {/* Error */}
      {state.error ? (
        <Card className="ring-red-200/70">
          <div className="text-sm font-semibold text-red-700">Transfer failed</div>
          <div className="mt-1 text-sm text-red-700">{state.error}</div>
        </Card>
      ) : null}

      {/* Actions */}
      <div className="flex items-center justify-end gap-2">
        <Button
          type="submit"
          disabled={!canSubmit}
        >
          {isSending ? "Sending…" : "Send"}
        </Button>
      </div>
    </form>
  );
}
