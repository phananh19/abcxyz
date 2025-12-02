import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useDatabases = () => {
  return useQuery({
    queryKey: ["databases"],
    queryFn: async () => {
      const res = await axios.get("/api/databases");
      return res.data;
    },
  });
};