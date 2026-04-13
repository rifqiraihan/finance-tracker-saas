import "dotenv/config";
import { createTransaction } from "./services/transaction.service";

async function main() {
  const data = await createTransaction({
    amount: 100000,
    type: "expense",
    category: "food",
    date: new Date(),
    userId: "cuid_1",
  });

  console.log(data);
  console.log("DB URL:", process.env.DATABASE_URL);
}

main();