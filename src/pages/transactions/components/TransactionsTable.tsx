import type { Transaction } from "../../../context/Wallet.types";
import StatusBadge from "./StatusBadge";

function formatAED(amount: number) {
  return `AED ${amount.toFixed(2)}`;
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString(); // later we can improve formatting
}

export default function TransactionsTable({
  rows,
}: {
  rows: Transaction[];
}) {
  return (
    <div className="overflow-hidden rounded-2xl ring-1 ring-gray-200/70">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">
              Date
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">
              Beneficiary
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">
              Channel
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">
              Status
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600">
              Amount
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100 bg-white">
          {rows.map((tx) => (
            <tr key={tx.id} className="hover:bg-gray-50">
              <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">
                {formatDate(tx.createdAt)}
              </td>
              <td className="px-4 py-3">
                <div className="text-sm font-medium text-gray-900">
                  {tx.beneficiaryNameSnapshot}
                </div>
                <div className="text-xs text-gray-500">
                  {tx.beneficiaryAccountSnapshot}
                </div>
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">
                {tx.channel}
              </td>
              <td className="whitespace-nowrap px-4 py-3">
                <StatusBadge status={tx.status} />
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right text-sm font-semibold">
                {formatAED(tx.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
