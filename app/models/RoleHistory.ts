import mongoose, { Schema, Document, Model } from "mongoose"

export interface IRoleHistory extends Document {
  name: string
  Ghi_Chu?: string
  soLanSua: number
  soLanXoa: number
  action: string
  createdAt: Date
}

const RoleHistorySchema = new Schema<IRoleHistory>(
  {
    name: String,
    Ghi_Chu: String,
    soLanSua: Number,
    soLanXoa: Number,
    action: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
)

const RoleHistory: Model<IRoleHistory> =
  mongoose.models.RoleHistory || mongoose.model("RoleHistory", RoleHistorySchema)

export default RoleHistory
