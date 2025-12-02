// app/api/roles/route.ts
import { NextResponse } from "next/server"

import { getRoleModel } from "@/app/models/Role"
import { getDB } from "@/app/lib/mongodb"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const dbName = searchParams.get("db") || "test"

  const conn = await getDB(dbName)
  const Role = getRoleModel(conn)

  const roles = await Role.find().sort({ createdAt: -1 })
  return NextResponse.json(roles)
}

export async function POST(req: Request) {
  const body = await req.json()
  const dbName = body.db || "test"

  const conn = await getDB(dbName)
  const Role = getRoleModel(conn)

  const role = await Role.create(body.data)
  return NextResponse.json(role, { status: 201 })
}
