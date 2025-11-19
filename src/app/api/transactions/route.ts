import { auth } from "@/lib/auth";
import { createTransaction, listTransactionsByUser } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();
  const userId = session?.user?.id as string | undefined;
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const txns = listTransactionsByUser(userId);
  return NextResponse.json({ transactions: txns });
}

export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id as string | undefined;
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const { type, amount, category, note, date } = body || {};
  if (!type || !amount || !category || !date) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  const tx = createTransaction(userId, { type, amount, category, note: note || "", date });
  return NextResponse.json({ transaction: tx }, { status: 201 });
}
