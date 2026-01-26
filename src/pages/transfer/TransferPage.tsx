import { useEffect } from "react";
import Card from "../../ui/common/Card";
import TransferForm from "./components/TransferForm";
import { useWallet } from "../../context/WalletProvider";

export default function TransferPage() {
  const { state, loadBeneficiaries } = useWallet();

  // Load beneficiaries once when page opens
  useEffect(() => {
    loadBeneficiaries();
  }, [loadBeneficiaries]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Transfer</h1>
        <p className="mt-1 text-sm text-gray-500">
          Send money to a saved beneficiary.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Main form */}
        <Card className="lg:col-span-2">
          <div className="text-sm font-semibold">New transfer</div>
          <div className="mt-1 text-xs text-gray-500">
            Transfers subtract balance on{" "}
            <span className="font-medium">SUCCESS</span> and{" "}
            <span className="font-medium">PENDING</span>.
          </div>

          <div className="mt-5">
            <TransferForm />
          </div>
        </Card>

        {/* Side summary */}
        <Card>
          <div className="text-sm font-semibold">Wallet</div>

          <div className="mt-4">
            <div className="text-xs text-gray-500">Available balance</div>
            <div className="mt-1 text-xl font-semibold tracking-tight">
              {state.balanceHidden
                ? "AED ****"
                : `AED ${state.balance.toFixed(2)}`}
            </div>
          </div>

          <div className="mt-4">
            <div className="text-xs text-gray-500">Beneficiaries</div>
            <div className="mt-1 text-sm font-semibold">
              {state.loading.beneficiaries
                ? "Loading..."
                : state.beneficiaries.length}
            </div>
          </div>

          <div className="mt-4">
            <div className="text-xs text-gray-500">Transfer status</div>
            <div className="mt-1 text-sm font-semibold">
              {state.loading.transfer ? "Sending..." : "Idle"}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
