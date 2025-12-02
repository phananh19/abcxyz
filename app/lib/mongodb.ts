/* eslint-disable prefer-const */

// app/lib/mongodb.ts
import mongoose, { Connection } from "mongoose";

let cachedBase: Connection | null = null;
let cachedDB: Record<string, Connection> = {};

const BASE_URI =
  "mongodb+srv://admin:abcd1234@cluster0.0ilrplr.mongodb.net/?retryWrites=true&w=majority";

export const getBaseConnection = async (): Promise<Connection> => {
  if (cachedBase) return cachedBase;

  const conn = mongoose.createConnection(BASE_URI);
  await conn.asPromise(); // đảm bảo đã open

  cachedBase = conn;
  return conn;
};

export const getDB = async (dbName: string): Promise<Connection> => {
  if (cachedDB[dbName]) return cachedDB[dbName];

  const uri = `mongodb+srv://admin:abcd1234@cluster0.0ilrplr.mongodb.net/${dbName}?retryWrites=true&w=majority`;

  const conn = mongoose.createConnection(uri);
  await conn.asPromise();

  cachedDB[dbName] = conn;
  return conn;
};
