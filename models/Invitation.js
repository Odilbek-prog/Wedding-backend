import mongoose from "mongoose";

const InvitationSchema = new mongoose.Schema(
  {
    template: { type: String, required: true },
    groom: { type: String, required: true },
    bride: { type: String, required: true },
    date: { type: String },
    time: { type: String },
    venue: { type: String },
    address: { type: String },
    map: { type: String },
    coupleImage: {
      type: String,
      default: "",
    },
    slug: { type: String, required: true, unique: true },
  },
  { timestamps: true },
);

export default mongoose.model("Invitation", InvitationSchema);
