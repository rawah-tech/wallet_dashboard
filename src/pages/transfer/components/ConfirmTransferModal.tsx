import Button from "../../../ui/common/Button";
import Modal from "../../../ui/common/Modal";
import type { Beneficiary } from "../../../context/Wallet.types";

export default function ConfirmTransferModal({
  open,
  beneficiary,
  amount,
  onConfirm,
  onCancel,
  loading,
}: {
  open: boolean;
  beneficiary: Beneficiary | undefined;
  amount: number;
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
}) {
  // If modal is open but beneficiary not found, fail safely
  if (!open) return null;

  return (
    <Modal open={open} onClose={onCancel}>
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Confirm transfer</h2>

        {!beneficiary ? (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-200/60">
            Beneficiary not found. Please close and select a beneficiary again.
          </div>
        ) : (
          <div className="rounded-xl bg-gray-50 p-4 text-sm ring-1 ring-gray-200/60">
            <div className="flex items-center justify-between">
              <span className="text-gray-500">To</span>
              <span className="font-medium">{beneficiary.name}</span>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <span className="text-gray-500">Account</span>
              <span>{beneficiary.account}</span>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <span className="text-gray-500">Amount</span>
              <span className="font-semibold">AED {amount.toFixed(2)}</span>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            disabled={loading || !beneficiary}
          >
            {loading ? "Sending…" : "Confirm & Send"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
