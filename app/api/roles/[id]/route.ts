// app/api/roles/[id]/route.ts
import { NextResponse } from "next/server"

import { getRoleModel } from "@/app/models/Role"
import { getDB } from "@/app/lib/mongodb"

// ==========================
// GET BY ID
// ==========================
export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params

  const { searchParams } = new URL(req.url)
  const dbName = searchParams.get("db") || "test"

  const conn = await getDB(dbName)
  const Role = getRoleModel(conn)

  const role = await Role.findById(id)
  return NextResponse.json(role)
}

// ==========================
// UPDATE
// ==========================
export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  const body = await req.json()

  const dbName = body.db || "test"

  const conn = await getDB(dbName)
  const Role = getRoleModel(conn)

  const updated = await Role.findByIdAndUpdate(id, body.data, { new: true })

  if (!updated) {
    return NextResponse.json({ message: "Not found" }, { status: 404 })
  }

  return NextResponse.json(updated)
}

// ==========================
// DELETE
// ==========================
export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
    const { id } = await context.params;
  
    // Lấy db từ query
    const { searchParams } = new URL(req.url);
    const dbName = searchParams.get("db") || "test";
  
    const conn = await getDB(dbName);
    const Role = getRoleModel(conn);
  
    const deleted = await Role.findByIdAndDelete(id);
  
    if (!deleted) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }
  
    return NextResponse.json({ message: "Deleted" });
  }
  