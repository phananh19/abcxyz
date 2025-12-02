/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/databases/route.ts
import { NextResponse } from "next/server";
import { getBaseConnection } from "@/app/lib/mongodb";

export async function GET() {
  try {
    const conn = await getBaseConnection();

    const admin = conn.db!.admin();
    const dbList = await admin.listDatabases();
    const names = dbList.databases.map((db: any) => db.name);

    return NextResponse.json(names);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
    try {
      const url = new URL(req.url);
      const dbName = url.searchParams.get("name");
  
      if (!dbName) {
        return NextResponse.json({ error: "Missing DB name" }, { status: 400 });
      }
  
      const conn = await getBaseConnection();
      const client = conn.getClient();
      const db = client.db(dbName);
      await db.dropDatabase();
  
      return NextResponse.json({ success: true, message: `Deleted ${dbName}` });
    } catch (err: any) {
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  }

