import { NextResponse } from "next/server"
import { getDienModel } from "@/app/models/Dien"
import { getDB } from "@/app/lib/mongodb"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const dbName = searchParams.get("db") || "test"

  const conn = await getDB(dbName)
  const Dien = getDienModel(conn)

  const items = await Dien.find().sort({ createdAt: -1 })
  return NextResponse.json(items)
}

export async function POST(req: Request) {
  const body = await req.json()
  const dbName = body.db || "test"

  const conn = await getDB(dbName)
  const Dien = getDienModel(conn)

  const item = await Dien.create(body.data)
  return NextResponse.json(item, { status: 201 })
}
