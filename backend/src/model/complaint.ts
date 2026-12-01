import mongoose, { Schema, Document } from "mongoose";

interface IComplaint extends Document {
  title: string;
  category: string;
  location: string;
  description: string;
  status: "Pending" | "In Progress" | "Resolved";
  student: mongoose.Types.ObjectId;
}

const complaintSchema = new Schema<IComplaint>(
  {
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending",
    },
    student: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

const Complaint = mongoose.model<IComplaint>(
  "Complaint",
  complaintSchema
);

export default Complaint;