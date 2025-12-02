/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useRoles } from "./queries/useRoles";
import { useDatabases } from "./queries/useDatabases";
import * as XLSX from "xlsx";

export default function RolesPage() {
  // -----------------------------
  // SELECT DATABASE
  // -----------------------------
  const [dbName, setDbName] = useState("roles_db");
  const [showCreateDB, setShowCreateDB] = useState(false);
  const [newDB, setNewDB] = useState("");

  // GET LIST DATABASES
  const dbList = useDatabases();

  // Hook CRUD roles theo DB
  const { rolesQuery, createRole, updateRole, deleteRole } = useRoles(dbName);

  // -----------------------------
  // CRUD STATE
  // -----------------------------
  const [editing, setEditing] = useState<any>(null);
  const [name, setName] = useState("");

  if (rolesQuery.isLoading) return <p>Loading...</p>;

  const handleSave = async () => {
    if (!name.trim()) return;

    if (editing?._id) {
      await updateRole.mutateAsync({ id: editing._id, data: { name } });
    } else {
      await createRole.mutateAsync({ name });
    }
    setEditing(null);
    setName("");
  };

  // -------------------------------
  // IMPORT EXCEL
  // -------------------------------
  const handleImportExcel = (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      const data = evt.target?.result;
      const workbook = XLSX.read(data, { type: "binary" });
      const rows = XLSX.utils.sheet_to_json(
        workbook.Sheets[workbook.SheetNames[0]]
      );

      for (const r of rows as any[]) {
        if (r.name) {
          await createRole.mutateAsync({ name: r.name });
        }
      }

      alert("Import thành công!");
    };
    reader.readAsBinaryString(file);
  };

  // -----------------------------
  // CREATE DATABASE
  // -----------------------------
  const handleCreateDB = () => {
    if (!newDB.trim()) return;
    setDbName(newDB.trim()); // auto switch sang DB mới
    setNewDB("");
    setShowCreateDB(false);
  };

  return (
    <div className="p-6 space-y-6">

      {/* ---------------------------
         CREATE DB BUTTON
      ---------------------------- */}
      <button
        onClick={() => setShowCreateDB(true)}
        className="bg-purple-600 text-white px-4 py-2 rounded shadow"
      >
        + Create DB
      </button>

      {/* ---------------------------
         CREATE DB FORM
      ---------------------------- */}
      {showCreateDB && (
        <div className="border p-4 rounded shadow w-[320px] space-y-3 bg-white">
          <h2 className="font-semibold text-lg">Create New Database</h2>

          <input
            className="border px-3 py-2 rounded w-full"
            placeholder="New database name..."
            value={newDB}
            onChange={(e) => setNewDB(e.target.value)}
          />

          <div className="flex gap-2">
            <button
              onClick={handleCreateDB}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Create
            </button>

            <button
              onClick={() => {
                setShowCreateDB(false);
                setNewDB("");
              }}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ---------------------------
         LIST DATABASES
      ---------------------------- */}
      <div className="p-4 bg-white rounded shadow">
  <h2 className="text-lg font-bold mb-2">Danh sách Database</h2>

  {dbList.isLoading && <p>Đang tải...</p>}

  {dbList.data?.map((db: string) => (
    <div
      key={db}
      className="flex justify-between items-center border p-2 rounded mb-1"
    >
      <span>{db}</span>

      <div className="flex gap-2">
        <button
          onClick={() => setDbName(db)}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Use
        </button>

        <button
          onClick={async () => {
            if (confirm(`Bạn có chắc muốn xoá database "${db}"?`)) {
              await fetch(`/api/databases?name=${encodeURIComponent(db)}`, {
                method: "DELETE",
              });
              
              dbList.refetch();

              // Nếu DB hiện tại bị xoá -> chọn database trắng
              if (db === dbName) setDbName("roles_db");
            }
          }}
          className="bg-red-600 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  ))}
</div>

      {/* ---------------------------
         CURRENT DB
      ---------------------------- */}
      <h1 className="text-xl font-bold">
        Role Management <span className="text-gray-500">({dbName})</span>
      </h1>

      {/* ---------------------------
         CRUD ROLE INPUT
      ---------------------------- */}
      <div className="flex gap-2">
        <input
          className="border px-2 py-1"
          placeholder="Role name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          onClick={handleSave}
          className="bg-blue-500 text-white px-3 py-1"
        >
          {editing ? "Update" : "Add"}
        </button>
      </div>

      {/* ---------------------------
         IMPORT EXCEL
      ---------------------------- */}
      <div>
        <label className="bg-purple-500 text-white px-3 py-1 cursor-pointer">
          Import Excel
          <input
            type="file"
            accept=".xlsx, .xls"
            onChange={handleImportExcel}
            className="hidden"
          />
        </label>
      </div>

      {/* ---------------------------
         LIST ROLES
      ---------------------------- */}
      <ul className="space-y-2">
        {rolesQuery.data?.map((r: any) => (
          <li key={r._id} className="border p-2 flex justify-between">
            <span>{r.name}</span>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setEditing(r);
                  setName(r.name);
                }}
                className="bg-green-500 text-white px-3 py-1"
              >
                Edit
              </button>
              <button
                onClick={() => deleteRole.mutate(r._id)}
                className="bg-red-500 text-white px-3 py-1"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}