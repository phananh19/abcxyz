import { NextResponse } from "next/server"
import { getDienModel } from "@/app/models/Dien"
import { getDB } from "@/app/lib/mongodb"

// GET
export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  const { searchParams } = new URL(req.url)
  const dbName = searchParams.get("db") || "test"

  const conn = await getDB(dbName)
  const Dien = getDienModel(conn)

  const item = await Dien.findById(id)
  return NextResponse.json(item)
}

// UPDATE
export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  const body = await req.json()

  const conn = await getDB(body.db || "test")
  const Dien = getDienModel(conn)

  const updated = await Dien.findByIdAndUpdate(id, body.data, { new: true })
  if (!updated) return NextResponse.json({ message: "Not found" }, { status: 404 })

  return NextResponse.json(updated)
}

// DELETE
export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  const { searchParams } = new URL(req.url)
  const dbName = searchParams.get("db") || "test"

  const conn = await getDB(dbName)
  const Dien = getDienModel(conn)

  const deleted = await Dien.findByIdAndDelete(id)
  if (!deleted) return NextResponse.json({ message: "Not found" }, { status: 404 })

  return NextResponse.json({ message: "Deleted" })
}
