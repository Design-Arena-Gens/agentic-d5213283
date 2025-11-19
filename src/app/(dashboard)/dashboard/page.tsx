import { auth } from "@/lib/auth";
import { listTransactionsByUser } from "@/lib/db";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user?.id as string | undefined;
  if (!userId) return null;
  const txns = listTransactionsByUser(userId);
  const income = txns.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = txns.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard title="Income" value={`$${income.toFixed(2)}`} />
        <StatCard title="Expenses" value={`$${expense.toFixed(2)}`} />
        <StatCard title="Balance" value={`$${balance.toFixed(2)}`} />
      </div>
      <div className="rounded-lg border bg-white p-4">
        <h2 className="mb-3 text-lg font-semibold">Recent Transactions</h2>
        <TransactionsTable txns={txns.slice(0, 10)} />
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-lg border bg-white p-4">
      <div className="text-sm text-neutral-500">{title}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}

function TransactionsTable({ txns }: { txns: any[] }) {
  return (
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
  );
}
