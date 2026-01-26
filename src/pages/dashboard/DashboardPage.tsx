import { useEffect } from "react";
import Card from "../../ui/common/Card";
import Button from "../../ui/common/Button";
import { useWallet } from "../../context/WalletProvider";

function formatAED(amount: number) {
  // Keep formatting in UI, not in state
  return `AED ${amount.toFixed(2)}`;
}

function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <Card>
      <div className="text-sm text-gray-500">{label}</div>
      <div className="mt-2 text-3xl font-semibold tracking-tight">{value}</div>
      {hint ? <div className="mt-2 text-xs text-gray-500">{hint}</div> : null}
    </Card>
  );
}

export default function DashboardPage() {
  const {
    state,
    toggleBalanceVisibility,
    loadTransactions,
    clearError,
  } = useWallet();

  // Load transactions once when the dashboard mounts
  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const balanceValue = state.balanceHidden
    ? "AED ****"
    : formatAED(state.balance);

  const recent = state.transactions.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            Overview of your wallet activity.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={toggleBalanceVisibility}>
            {state.balanceHidden ? "Show balance" : "Hide balance"}
          </Button>
          <Button>Send Money</Button>
        </div>
      </div>

      {/* KPI grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Wallet Balance"
          value={balanceValue}
          hint="Privacy toggle supported"
        />
        <StatCard
          label="Beneficiaries"
          value={String(state.beneficiaries.length)}
          hint="Saved recipients"
        />
        <StatCard
          label="Transactions"
          value={String(state.transactions.length)}
          hint="All-time count"
        />
      </div>

      {/* Recent activity: Loading / Error / Success */}
      {state.loading.transactions ? (
        <Card>
          <div className="text-sm font-semibold">Loading transactions...</div>
          <div className="mt-1 text-xs text-gray-500">Fetching mock data</div>
        </Card>
      ) : state.error ? (
        <Card className="ring-red-200/70">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-red-700">
                Failed to load transactions
              </div>
              <div className="mt-1 text-sm text-red-700">{state.error}</div>
            </div>
            <Button
              variant="ghost"
              className="text-red-700 hover:bg-red-50"
              onClick={clearError}
            >
              Dismiss
            </Button>
          </div>
        </Card>
      ) : (
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Recent activity</div>
              <div className="mt-1 text-xs text-gray-500">
                Latest {recent.length} transfers
              </div>
            </div>
            <Button variant="ghost">See all</Button>
          </div>

          <div className="mt-4 space-y-3">
            {recent.length === 0 ? (
              <div className="text-sm text-gray-500">
                No transactions yet.
              </div>
            ) : (
              recent.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">
                      {tx.beneficiaryNameSnapshot}
                    </div>
                    <div className="mt-1 text-xs text-gray-500">
                      {tx.channel} - {tx.status}
                    </div>
                  </div>

                  <div className="text-sm font-semibold">
                    {formatAED(tx.amount)}
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
