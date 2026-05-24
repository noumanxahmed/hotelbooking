import moongoose from "mongoose";

const roomSchema = new moongoose.Schema(
  {
    hotel: { type: String, ref: "Hotel", required: true },
    roomType: { type: String, required: true },
    pricePerNight: { type: Number, required: true },
    amenities: { type: Array, required: true },
    images: { type: String },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const Room = moongoose.model("Room", roomSchema);

export default Room;
