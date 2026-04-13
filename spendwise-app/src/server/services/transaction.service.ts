import { db } from "../db/client";

type CreateTransactionInput = {
  amount: number;
  type: "income" | "expense";
  category: string;
  note?: string;
  date: Date;
  userId: string;
};

export const createTransaction = async (input: CreateTransactionInput) => {
  return db.transaction.create({
    data: input,
  });
};

export const getTransactionsByUser = async (userId: string) => {
  return db.transaction.findMany({
    where: { userId },
    orderBy: { date: "desc" },
  });
};