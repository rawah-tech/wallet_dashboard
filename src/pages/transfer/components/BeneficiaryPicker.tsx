import { useMemo, useState } from "react";
import type { Beneficiary } from "../../../context/Wallet.types";

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

export default function BeneficiaryPicker({
  beneficiaries,
  value,
  onChange,
  disabled,
}: {
  beneficiaries: Beneficiary[];
  value: string;
  onChange: (id: string) => void;
  disabled?: boolean;
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    // If no search text → show all
    if (!q) return beneficiaries;

    return beneficiaries.filter((b) => {
      const name = (b.name ?? "").toLowerCase();
      const account = (b.account ?? "").toLowerCase();
      const bank = (b.bank ?? "").toLowerCase();

      return name.includes(q) || account.includes(q) || bank.includes(q);
    });
  }, [beneficiaries, query]);

  return (
    <div className="space-y-2">
      <input
        className="w-full rounded-xl bg-white px-3 py-2 text-sm ring-1 ring-gray-200/70 focus:outline-none focus:ring-2 focus:ring-gray-300"
        placeholder="Search by name / account / bank…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        disabled={disabled}
      />

      <div className="overflow-hidden rounded-2xl ring-1 ring-gray-200/70">
        <div className="max-h-64 overflow-auto bg-white">
          {filtered.length === 0 ? (
            <div className="p-4 text-sm text-gray-500">
              No matches for <span className="font-medium">“{query}”</span>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {filtered.map((b) => {
                const selected = b.id === value;

                return (
                  <li key={b.id}>
                    <button
                      type="button"
                      onClick={() => onChange(b.id)}
                      disabled={disabled}
                      className={cn(
                        "w-full p-4 text-left transition",
                        "hover:bg-gray-50",
                        selected && "bg-gray-50"
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-gray-900">
                            {b.name}
                          </div>
                          <div className="mt-1 text-xs text-gray-500">
                            {b.account}
                            {b.bank ? ` • ${b.bank}` : ""}
                          </div>
                        </div>

                        {selected ? (
                          <span className="rounded-full bg-gray-900 px-2.5 py-1 text-xs font-medium text-white">
                            Selected
                          </span>
                        ) : (
                          <span className="text-xs text-gray-400">Pick</span>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <div className="text-xs text-gray-500">
        Showing <span className="font-medium">{filtered.length}</span> of{" "}
        <span className="font-medium">{beneficiaries.length}</span>
      </div>
    </div>
  );
}
