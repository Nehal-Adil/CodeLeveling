import { db } from "./src/db/index.js";
import { users } from "./src/db/schema/user.js";

try {
  const result = await db.select().from(users);
  console.log(result);
} catch (err) {
  console.error("FULL ERROR:", err);
  console.error("CAUSE:", err.cause);
}
