"use client"

import { useState } from "react"
import { useDiens } from "../queries/useDiens"

export default function DiensPage() {
  const [dbName, setDbName] = useState("dien_db")
  const { itemsQuery, createItem, updateItem, deleteItem } = useDiens(dbName)

  const [editing, setEditing] = useState<any>(null)
  const [form, setForm] = useState({
    phongId: "",
    chiSoCu: "",
    chiSoMoi: "",
  })

  const handleSave = async () => {
    const data = {
      phongId: Number(form.phongId),
      chiSoCu: Number(form.chiSoCu),
      chiSoMoi: Number(form.chiSoMoi),
    }

    if (editing?._id) {
      await updateItem.mutateAsync({ id: editing._id, data })
    } else {
      await createItem.mutateAsync(data)
    }

    setEditing(null)
    setForm({ phongId: "", chiSoCu: "", chiSoMoi: "" })
  }

  if (itemsQuery.isLoading) return <p>Loading...</p>

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Quản lý điện ({dbName})</h1>

      {/* FORM */}
      <div className="space-y-3">
        <input
          className="border px-2 py-1"
          placeholder="Phòng ID"
          value={form.phongId}
          onChange={(e) => setForm({ ...form, phongId: e.target.value })}
        />
        <input
          className="border px-2 py-1"
          placeholder="Chỉ số cũ"
          value={form.chiSoCu}
          onChange={(e) => setForm({ ...form, chiSoCu: e.target.value })}
        />
        <input
          className="border px-2 py-1"
          placeholder="Chỉ số mới"
          value={form.chiSoMoi}
          onChange={(e) => setForm({ ...form, chiSoMoi: e.target.value })}
        />

        <button onClick={handleSave} className="bg-blue-500 text-white px-4 py-2">
          {editing ? "Update" : "Add"}
        </button>
      </div>

      {/* LIST */}
      <ul className="space-y-2">
        {itemsQuery.data?.map((item: any) => (
          <li key={item._id} className="border p-3 flex justify-between">
            <span>
              Phòng: {item.phongId} – {item.chiSoCu} → {item.chiSoMoi}
            </span>
            <div className="flex gap-2">
              <button
                className="bg-green-500 text-white px-3"
                onClick={() => {
                  setEditing(item)
                  setForm({
                    phongId: item.phongId,
                    chiSoCu: item.chiSoCu,
                    chiSoMoi: item.chiSoMoi,
                  })
                }}
              >
                Edit
              </button>

              <button
                className="bg-red-500 text-white px-3"
                onClick={() => deleteItem.mutate(item._id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
