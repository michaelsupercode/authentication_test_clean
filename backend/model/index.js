import dotenv from "dotenv";
import mongoose from "mongoose";
export default mongoose;

export { UserModel } from "./UserModel.js";

dotenv.config({ path: new URL("../.env", import.meta.url).pathname });

mongoose.connect(process.env.DB).then(async () => {
	try {
		await mongoose.connection.collection("users").dropIndex("password_1");
		console.log("Dropped legacy MongoDB index: password_1");
	} catch (error) {
		if (error?.codeName !== "IndexNotFound") {
			console.warn("Could not drop legacy index password_1:", error?.message || error);
		}
	}
});