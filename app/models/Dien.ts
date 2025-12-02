/* eslint-disable @typescript-eslint/no-explicit-any */
import mongoose, { Schema, Document, Model } from "mongoose"
import DienHistory from "./DienHistory"

export const getDienModel = (conn: any) => {
  const DienSchema = new Schema(
    {
      phongId: Number,
      userId: Number,
      chiSoCu: Number,
      chiSoMoi: Number,
      donGia: { type: Number, default: 3500 },
      ngayGhi: String,
      thangNam: String,

      createdById: Number,
      updatedById: Number,
      deletedById: Number,

      ngayGioTao: Date,
      gioTao: String,
      ngayTao: String,

      soLanSua: { type: Number, default: 0 },
      soLanXoa: { type: Number, default: 0 },
    },
    { timestamps: true }
  )

  return conn.models.Dien || conn.model("Dien", DienSchema)
}

export interface IDien extends Document {
  phongId: number
  userId?: number
  chiSoCu: number
  chiSoMoi: number
  donGia: number
  ngayGhi: string
  thangNam: string
  createdById?: number
  updatedById?: number
  deletedById?: number
  ngayGioTao: Date
  gioTao: string
  ngayTao: string
  soLanSua: number
  soLanXoa: number
  createdAt: Date
  updatedAt: Date
}

const DienSchema = new Schema<IDien>(
  {
    phongId: { type: Number, required: true },
    userId: Number,
    chiSoCu: { type: Number, required: true },
    chiSoMoi: { type: Number, required: true },
    donGia: { type: Number, default: 3500 },
    ngayGhi: String,
    thangNam: String,

    createdById: Number,
    updatedById: Number,
    deletedById: Number,

    ngayGioTao: Date,
    gioTao: String,
    ngayTao: String,

    soLanSua: { type: Number, default: 0 },
    soLanXoa: { type: Number, default: 0 },
  },
  { timestamps: true }
)

// INSERT
DienSchema.pre("save", function () {
  if (!this.ngayGhi) {
    this.ngayGhi = new Date().toLocaleDateString("vi-VN")
  }
})

DienSchema.post("save", async function (doc) {
  await DienHistory.create({
    ...doc.toObject(),
    crud_Time: new Date(),
    hanhDong: "CREATE",
  })
})

// UPDATE
DienSchema.pre("findOneAndUpdate", function () {
  const update: any = this.getUpdate()
  update.$inc = update.$inc || {}
  update.$inc.soLanSua = 1
})

DienSchema.post("findOneAndUpdate", async function (doc) {
  if (!doc) return
  await DienHistory.create({
    ...doc.toObject(),
    crud_Time: new Date(),
    hanhDong: "UPDATE",
  })
})

// SOFT DELETE (soLanXoa++)
DienSchema.post("findOneAndUpdate", async function (doc, next) {
  if (!doc) return
  const update: any = this.getUpdate()
  if (update.$inc?.soLanXoa) {
    await DienHistory.create({
      ...doc.toObject(),
      crud_Time: new Date(),
      hanhDong: "DELETE_SOFT",
    })
  }
  next?.()
})

// HARD DELETE
DienSchema.pre("findOneAndDelete", async function () {
  const doc: any = await this.model.findOne(this.getQuery())
  if (!doc) return
  await DienHistory.create({
    ...doc.toObject(),
    crud_Time: new Date(),
    hanhDong: "DELETE_HARD",
  })
})

const Dien: Model<IDien> = mongoose.models.Dien || mongoose.model("Dien", DienSchema)
export default Dien
