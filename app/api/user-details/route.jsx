
import { db } from "@/configs/db";
import { USER_TABLE } from "@/configs/schema";
import { NextResponse } from "next/server";

export async function GET() {
  const data = await db.select().from(USER_TABLE);

  return NextResponse.json(data);
}


