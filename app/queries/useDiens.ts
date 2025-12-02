/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"

const api = axios.create({ baseURL: "/api" })

export const useDiens = (dbName: string = "test") => {
  const qc = useQueryClient()

  const itemsQuery = useQuery({
    queryKey: ["diens", dbName],
    queryFn: async () => (await api.get(`/diens?db=${dbName}`)).data,
  })

  const createItem = useMutation({
    mutationFn: (data: any) =>
      api.post("/diens", { db: dbName, data }).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["diens", dbName] }),
  })

  const updateItem = useMutation({
    mutationFn: ({ id, data }: any) =>
      api.put(`/diens/${id}`, { db: dbName, data }).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["diens", dbName] }),
  })

  const deleteItem = useMutation({
    mutationFn: (id: string) =>
      api.delete(`/diens/${id}?db=${dbName}`).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["diens", dbName] }),
  })

  return { itemsQuery, createItem, updateItem, deleteItem }
}
