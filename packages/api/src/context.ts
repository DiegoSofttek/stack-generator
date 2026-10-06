import type { Session } from "@stack-generator/auth";
import type { Database } from "@stack-generator/db";

export type Context = {
  session: Session | null;
  db: Database;
};
