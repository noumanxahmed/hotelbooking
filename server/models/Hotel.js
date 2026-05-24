import moongoose from "mongoose";

const hotelSchema = new moongoose.Schema(
  {
    name: { type: String, required: true },
    address: { type: String, required: true },
    contact: { type: String, required: true },
    owner: { type: String, required: true, ref: "User" },
    city: { type: String, required: true },
  },
  { timestamps: true },
);

const Hotel = moongoose.model("Hotel", hotelSchema);

export default Hotel;
