import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IPropertyImage {
  url: string;
  publicId: string;
}

export interface IProperty extends Document {
  title: string;
  description: string;
  location: string;
  coordinates?: {
    type: "Point";
    coordinates: [number, number];
  };
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  squareFeet?: number;
  price: number;
  features: string[];
  images: IPropertyImage[];
  owner: Types.ObjectId;
  status: "draft" | "pending" | "verified" | "rejected";
  createdAt: Date;
  updatedAt: Date;
}

const PropertySchema = new Schema<IProperty>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },

    coordinates: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], default: undefined },
    },

    bedrooms: { type: Number, required: true, min: 1 },
    bathrooms: { type: Number, required: true, min: 1 },
    maxGuests: { type: Number, required: true, min: 1 },
    squareFeet: { type: Number, min: 50 },
    price: { type: Number, required: true, min: 0 },
    features: [{ type: String, trim: true }],
    images: [
      {
        url: { type: String, required: true },
        publicId: { type: String, required: true },
      },
    ],
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["draft", "pending", "verified", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true },
);

PropertySchema.index({ coordinates: "2dsphere" });

PropertySchema.index({ owner: 1 });
PropertySchema.index({ status: 1 });

//property search indexes
PropertySchema.index({
  title: "text",
  description: "text",
  location: "text",
});

PropertySchema.index({ price: 1 });
PropertySchema.index({ features: 1 });

const Property: Model<IProperty> = mongoose.model<IProperty>(
  "Property",
  PropertySchema,
);

export default Property;
