import { createAuth } from "@stack-generator/auth";
import { createDb } from "@stack-generator/db";

import { ENV } from "./env.server";

export const db = createDb(ENV);
export const auth = createAuth(ENV, db);
