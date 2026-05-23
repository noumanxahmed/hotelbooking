import User from "../models/User.js";
import { Webhook } from "svix";
const clerkWebHooks = async (req, res) => {
  try {
    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    //Getting Headers
    const headers = {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    };
    // verify Headers
    await whook.verify(JSON.stringify(req.body), headers);
    const { data, type } = req.body;
    const userData = {
      _id: data.id,
      email: data.email_addresses[0].email_address,
      username: data.first_name + "" + data.last_name,
      image: data.image_url,
    };

    switch (type) {
      case "user.created":
        // Handle user created event
        await User.create(userData);
        break;
      case "user.updated":
        // Handle user updated event
        await User.findByIdAndUpdate(data.id, userData);
        break;
      case "user.deleted":
        // Handle user deleted event
        await User.findByIdAndDelete(data.id);
        break;
      default:
        break;
    }

    res
      .status(200)
      .json({ success: true, message: "Webhook received successfully" });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error occurred while processing webhook",
    });
  }
};

export default clerkWebHooks;
