/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"

const api = axios.create({ baseURL: "/api" })
export default api

export const useRoles = (dbName: string = "test") => {
  const qc = useQueryClient()

  // GET /roles?db=xxx
  const rolesQuery = useQuery({
    queryKey: ["roles", dbName],
    queryFn: async () => {
      const res = await api.get(`/roles?db=${dbName}`)
      return res.data
    },
  })

  // POST
  const createRole = useMutation({
    mutationFn: (data: any) =>
      api.post("/roles", { db: dbName, data }).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["roles", dbName] }),
  })

  // PUT
  const updateRole = useMutation({
    mutationFn: ({ id, data }: any) =>
      api.put(`/roles/${id}`, { db: dbName, data }).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["roles", dbName] }),
  })

  // DELETE
  const deleteRole = useMutation({
    mutationFn: (id: string) =>
      api.delete(`/roles/${id}?db=${dbName}`).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["roles", dbName] }),
  })

  return { rolesQuery, createRole, updateRole, deleteRole }
}


