import type { Transaction, Beneficiary, TransferStatus } from "../context/Wallet.types";

/**
 * Simulate network latency.
 * This makes loading states real and testable.
 */
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Mock beneficiaries (would come from backend in real app)
 */
const mockBeneficiaries: Beneficiary[] = [
  {
    id: "b1",
    name: "Ahmed Ali",
    account: "**** 8891",
    bank: "ABC Bank",
  },
  {
    id: "b2",
    name: "Sara Hassan",
    account: "**** 4412",
    bank: "XYZ Bank",
  },
];

/**
 * Mock transactions
 */
const mockTransactions: Transaction[] = [
  {
    id: "t1",
    createdAt: new Date().toISOString(),
    beneficiaryId: "b1",
    beneficiaryNameSnapshot: "Ahmed Ali",
    beneficiaryAccountSnapshot: "**** 8891",
    amount: 120,
    currency: "AED",
    channel: "Mobile",
    status: "SUCCESS",
  },
  {
    id: "t2",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    beneficiaryId: "b2",
    beneficiaryNameSnapshot: "Sara Hassan",
    beneficiaryAccountSnapshot: "**** 4412",
    amount: 50,
    currency: "AED",
    channel: "Web",
    status: "FAILED",
  },
  {
    id: "t3",
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    beneficiaryId: "b1",
    beneficiaryNameSnapshot: "Ahmed Ali",
    beneficiaryAccountSnapshot: "**** 8891",
    amount: 300,
    currency: "AED",
    channel: "Mobile",
    status: "PENDING",
  },
];

/**
 * Fetch wallet-related data
 */
export async function fetchTransactions(): Promise<Transaction[]> {
  await delay(800); // simulate API delay
  return mockTransactions;
}

export async function fetchBeneficiaries(): Promise<Beneficiary[]> {
  await delay(500);
  return mockBeneficiaries;
}

/**
 * Simulate a transfer request.
 * Randomly fails to test error handling.
 */
export async function sendTransfer(input: {
  beneficiaryId: string;
  amount: number;
}): Promise<{ transaction: Transaction }> {
  await delay(1000);

  const status: TransferStatus =
    Math.random() < 0.8 ? "SUCCESS" : "FAILED";

  const beneficiary = mockBeneficiaries.find(
    (b) => b.id === input.beneficiaryId
  );

  if (!beneficiary) {
    throw new Error("Beneficiary not found");
  }

  const tx: Transaction = {
    id: `t${Date.now()}`,
    createdAt: new Date().toISOString(),
    beneficiaryId: beneficiary.id,
    beneficiaryNameSnapshot: beneficiary.name,
    beneficiaryAccountSnapshot: beneficiary.account,
    amount: input.amount,
    currency: "AED",
    channel: "Web",
    status,
  };

  return { transaction: tx };
}
