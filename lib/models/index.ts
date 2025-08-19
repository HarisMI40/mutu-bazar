import mongoose, { Schema, Document } from 'mongoose'
import type { Stand as StandType, Product as ProductType } from '../types'

// Interface untuk Document MongoDB
export interface StandDocument extends Omit<StandType, 'id'>, Document {
  _id: string
}

export interface ProductDocument extends Omit<ProductType, 'id'>, Document {
  _id: string
}

// Schema untuk Stand
const StandSchema = new Schema<StandDocument>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  className: { type: String, required: true },
  location: { type: String },
  description: { type: String, required: true },
  bannerImage: { type: String, required: true },
  students: [{ type: String }],
}, {
  timestamps: true,
  toJSON: {
    transform: function(doc, ret) {
      ret.id = ret._id.toString()
      delete (ret as any)._id
      delete (ret as any).__v
      return ret
    }
  }
})

// Schema untuk Product
const ProductSchema = new Schema<ProductDocument>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  standId: { type: String, required: true },
  tags: [{ type: String }],
}, {
  timestamps: true,
  toJSON: {
    transform: function(doc, ret) {
      ret.id = ret._id.toString()
      delete (ret as any)._id
      delete (ret as any).__v
      return ret
    }
  }
})

// Index untuk pencarian
ProductSchema.index({ name: 'text', description: 'text', category: 'text' })

// Export models
export const StandModel = mongoose.models.Stand || mongoose.model<StandDocument>('Stand', StandSchema)
export const ProductModel = mongoose.models.Product || mongoose.model<ProductDocument>('Product', ProductSchema)
