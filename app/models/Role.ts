/* eslint-disable @typescript-eslint/no-explicit-any */
import mongoose, { Schema, Document, Model } from "mongoose"
import RoleHistory from "./RoleHistory"



export const getRoleModel = (conn: any) => {
  const RoleSchema = new Schema(
    {
      name: String,
      Ghi_Chu: String,
      soLanSua: Number,
      soLanXoa: Number,
    },
    { timestamps: true }
  );

  return conn.models.Role || conn.model("Role", RoleSchema);
};


export interface IRole extends Document {
  name: string
  Ghi_Chu?: string
  soLanSua: number
  soLanXoa: number
  createdAt: Date
  updatedAt: Date
}

const RoleSchema = new Schema<IRole>(
  {
    name: { type: String, required: true, unique: true },
    Ghi_Chu: { type: String },
    soLanSua: { type: Number, default: 0 },
    soLanXoa: { type: Number, default: 0 },
  },
  { timestamps: true }
)

// --------- MIDDLEWARE / TRIGGERS ---------

// Trigger INSERT: set Ghi_Chu + create history
RoleSchema.pre("save", function () {
  if (!this.Ghi_Chu) {
    this.Ghi_Chu = `roleId là ${this._id}`
  }
})

// 2️⃣ Nếu bạn muốn dùng async:
// RoleSchema.pre("save", async function () {
//   if (!this.Ghi_Chu) {
//     this.Ghi_Chu = `roleId là ${this._id}`
//   }
// })
// Dùng async nếu bạn muốn gọi các thao tác async (như validate hoặc fetch dữ liệu trước khi lưu).

RoleSchema.post("save", async function (doc) {
  // chỉ tạo 1 lần
  await RoleHistory.create({
    name: doc.name,
    Ghi_Chu: doc.Ghi_Chu,
    soLanSua: doc.soLanSua,
    soLanXoa: doc.soLanXoa,
    action: "CREATE",
  })
})

// Trigger UPDATE: soLanSua + history
RoleSchema.pre("findOneAndUpdate", async function () {
  const update: any = this.getUpdate()
  update.$inc = update.$inc || {}
  update.$inc.soLanSua = 1
})

RoleSchema.post("findOneAndUpdate", async function (doc) {
  if (!doc) return
  await RoleHistory.create({
    name: doc.name,
    Ghi_Chu: doc.Ghi_Chu,
    soLanSua: doc.soLanSua,
    soLanXoa: doc.soLanXoa,
    action: "UPDATE",
  })
})

// Trigger SOFT DELETE: increase soLanXoa + history
RoleSchema.post("findOneAndUpdate", async function (doc, next) {
  if (!doc) return
  const query: any = this.getUpdate()
  if (query.$inc?.soLanXoa) {
    await RoleHistory.create({
      name: doc.name,
      Ghi_Chu: doc.Ghi_Chu,
      soLanSua: doc.soLanSua,
      soLanXoa: doc.soLanXoa,
      action: "DELETE_SOFT",
    })
  }
  next?.()
})

// Trigger HARD DELETE: history
RoleSchema.pre("findOneAndDelete", async function () {
  const doc: any = await this.model.findOne(this.getQuery())
  if (!doc) return
  await RoleHistory.create({
    name: doc.name,
    Ghi_Chu: doc.Ghi_Chu,
    soLanSua: doc.soLanSua,
    soLanXoa: doc.soLanXoa,
    action: "DELETE_HARD",
  })
})

const Role: Model<IRole> = mongoose.models.Role || mongoose.model("Role", RoleSchema)
export default Role
