import { createBrowserRouter } from "react-router-dom";
import DashboardPage from "../pages/dashboard/DashboardPage";
import TransferPage from "../pages/transfer/TransferPage";
import TransactionsPage from "../pages/transactions/TransactionsPage";
import AppLayout from "../ui/layout/AppLayout";

// We will create these pages next (for now we'll add placeholders)


/**
 * createBrowserRouter creates a URL-based router.
 * - "/" is the Dashboard
 * - "/transfer" is Send Money
 * - "/transactions" is the transactions table
 *
 * AppLayout is the shared layout (navbar + content area)
 */
export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "transfer", element: <TransferPage /> },
      { path: "transactions", element: <TransactionsPage /> },
    ],
  },
]);
