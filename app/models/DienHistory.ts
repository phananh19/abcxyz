import mongoose, { Schema, Document, Model } from "mongoose"

export interface IDienHistory extends Document {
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

  crud_Time: Date
  hanhDong: string
  ghiChu?: string
}

const DienHistorySchema = new Schema<IDienHistory>(
  {
    phongId: Number,
    userId: Number,
    chiSoCu: Number,
    chiSoMoi: Number,
    donGia: Number,
    ngayGhi: String,
    thangNam: String,

    createdById: Number,
    updatedById: Number,
    deletedById: Number,

    ngayGioTao: Date,
    gioTao: String,
    ngayTao: String,

    soLanSua: Number,
    soLanXoa: Number,

    crud_Time: Date,
    hanhDong: { type: String, required: true },
    ghiChu: String,
  },
  { timestamps: { createdAt: true, updatedAt: false } }
)

const DienHistory: Model<IDienHistory> =
  mongoose.models.DienHistory || mongoose.model("DienHistory", DienHistorySchema)

export default DienHistory
