import { db } from "@/configs/db";
import { USER_TABLE } from "@/configs/schema";
import { eq } from "drizzle-orm";

export async function POST(req) {
  try {
    const { id, fullName, email } = await req.json();

    if (!email) {
      return Response.json({ ok: false, error: "Missing email" });
    }

    const existing = await db.select().from(USER_TABLE)
      .where(eq(USER_TABLE.email, email));

    if (existing.length === 0) {
      await db.insert(USER_TABLE).values({
        name: fullName || "",
        email
      });
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.log("USER CREATE API ERROR →", err);
    return Response.json({ ok: false, error: err.message });
  }
}
