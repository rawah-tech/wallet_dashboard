import type { TransferStatus } from "../../../context/Wallet.types";

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

export default function StatusBadge({ status }: { status: TransferStatus }) {
  const styles =
    status === "SUCCESS"
      ? "bg-green-50 text-green-700 ring-green-200/60"
      : status === "FAILED"
      ? "bg-red-50 text-red-700 ring-red-200/60"
      : "bg-amber-50 text-amber-700 ring-amber-200/60";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1",
        styles
      )}
    >
      {status}
    </span>
  );
}
