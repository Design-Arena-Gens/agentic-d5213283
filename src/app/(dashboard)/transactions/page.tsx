import { auth } from "@/lib/auth";
import { listTransactionsByUser } from "@/lib/db";
import { NewTransactionForm } from "./transaction-form";

export default async function TransactionsPage() {
  const session = await auth();
  const userId = session?.user?.id as string | undefined;
  if (!userId) return null;
  const txns = listTransactionsByUser(userId);
  return (
    <div className="space-y-6">
      <div className="rounded-lg border bg-white p-4">
        <h2 className="mb-3 text-lg font-semibold">Add Transaction</h2>
        <NewTransactionForm />
      </div>
      <div className="rounded-lg border bg-white p-4">
        <h2 className="mb-3 text-lg font-semibold">All Transactions</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-neutral-50 text-left">
                <th className="p-2">Date</th>
                <th className="p-2">Type</th>
                <th className="p-2">Category</th>
                <th className="p-2">Note</th>
                <th className="p-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {txns.map((t) => (
                <tr key={t.id} className="border-t">
                  <td className="p-2">{new Date(t.date).toLocaleDateString()}</td>
                  <td className="p-2 capitalize">{t.type}</td>
                  <td className="p-2">{t.category}</td>
                  <td className="p-2">{t.note}</td>
                  <td className={`p-2 text-right ${t.type === "income" ? "text-green-600" : "text-red-600"}`}>
                    {t.type === "income" ? "+" : "-"}${t.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
