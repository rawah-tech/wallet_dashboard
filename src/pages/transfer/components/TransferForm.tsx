import { useMemo, useState } from "react";
import Button from "../../../ui/common/Button";
import Card from "../../../ui/common/Card";
import { useWallet } from "../../../context/WalletProvider";
import BeneficiaryPicker from "./BeneficiaryPicker";
import ConfirmTransferModal from "./ConfirmTransferModal";

/**
 * TransferForm
 *
 * Responsibilities:
 * - Collect transfer input (beneficiary, amount, note)
 * - Validate input (UI-level validation only)
 * - Ask user to confirm intent before executing transfer
 *
 * What it does NOT do:
 * - No direct reducer dispatching
 * - No business rules (handled in reducer)
 * - No API logic (handled in provider)
 */
export default function TransferForm() {
  const { state, sendTransfer, clearError } = useWallet();

  /* ---------------- Local UI state ---------------- */
  const [beneficiaryId, setBeneficiaryId] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  // Controls confirmation modal visibility
  const [confirmOpen, setConfirmOpen] = useState(false);

  /* ---------------- Derived state ---------------- */
  const isSending = state.loading.transfer;

  const amountNumber = useMemo(() => {
    const n = Number(amount);
    return Number.isFinite(n) ? n : 0;
  }, [amount]);

  const selectedBeneficiary = useMemo(() => {
    return state.beneficiaries.find((b) => b.id === beneficiaryId);
  }, [state.beneficiaries, beneficiaryId]);

  const canSubmit =
    !isSending &&
    beneficiaryId.length > 0 &&
    amount.trim().length > 0 &&
    amountNumber > 0;

  /* ---------------- Event handlers ---------------- */

  /**
   * First step only:
   * - Prevent submit
   * - Clear previous errors
   * - Open confirmation modal
   *
   * IMPORTANT:
   * No transfer happens here.
   */
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (!canSubmit) return;

    setConfirmOpen(true);
  };

  /**
   * Final execution after user confirms intent.
   */
  const confirmAndSend = async () => {
    await sendTransfer({
      beneficiaryId,
      amount: amountNumber,
    });

    setConfirmOpen(false);

    // Reset form after attempt
    setAmount("");
    setNote("");
  };

  /* ---------------- Render ---------------- */

  return (
    <>
      <form onSubmit={onSubmit} className="space-y-4">
        {/* Beneficiary */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Beneficiary
          </label>

          <BeneficiaryPicker
            beneficiaries={state.beneficiaries}
            value={beneficiaryId}
            onChange={setBeneficiaryId}
            disabled={isSending || state.loading.beneficiaries}
          />

          <div className="mt-2 text-xs text-gray-500">
            {state.loading.beneficiaries
              ? "Loading beneficiaries..."
              : state.beneficiaries.length === 0
              ? "No beneficiaries found."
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
            placeholder="Message to beneficiary..."
            disabled={isSending}
          />
        </div>

        {/* Error */}
        {state.error ? (
          <Card className="ring-red-200/70">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-red-700">
                  Transfer failed
                </div>
                <div className="mt-1 text-sm text-red-700">
                  {state.error}
                </div>
              </div>
              <Button
                variant="ghost"
                className="text-red-700 hover:bg-red-50"
                onClick={clearError}
                type="button"
              >
                Dismiss
              </Button>
            </div>
          </Card>
        ) : null}

        {/* Actions */}
        <div className="flex items-center justify-end gap-2">
          <Button type="submit" disabled={!canSubmit}>
            {isSending ? "Sending..." : "Send"}
          </Button>
        </div>
      </form>

      {/* Confirmation modal */}
      <ConfirmTransferModal
        open={confirmOpen}
        beneficiary={selectedBeneficiary}
        amount={amountNumber}
        loading={isSending}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmAndSend}
      />
    </>
  );
}
