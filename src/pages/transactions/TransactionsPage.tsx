import { useMemo, useState } from "react";
import Card from "../../ui/common/Card";
import Button from "../../ui/common/Button";
import { useWallet } from "../../context/WalletProvider";
import TransactionsTable from "./components/TransactionsTable";

const PAGE_SIZE = 5;

export default function TransactionsPage() {
  const { state } = useWallet();
  const [page, setPage] = useState(1);

  const total = state.transactions.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const rows = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return state.transactions.slice(start, start + PAGE_SIZE);
  }, [state.transactions, page]);

  const canPrev = page > 1;
  const canNext = page < totalPages;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Transactions
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View your transfer history (paginated).
          </p>
        </div>
      </div>

      <Card className="p-0">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div className="text-sm font-semibold">All transactions</div>
          <div className="text-xs text-gray-500">
            Page {page} of {totalPages} • {total} total
          </div>
        </div>

        <div className="p-5">
          {total === 0 ? (
            <div className="text-sm text-gray-500">No transactions yet.</div>
          ) : (
            <>
              <TransactionsTable rows={rows} />

              <div className="mt-4 flex items-center justify-between">
                <Button
                  variant="secondary"
                  disabled={!canPrev}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>

                <Button
                  variant="secondary"
                  disabled={!canNext}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                </Button>
              </div>
            </>
          )}
        </div>
      </Card>
    </div>
  );
}
