import mongoose, { Document, Model } from "mongoose";
import bcrypt from "bcrypt";

// User interface
export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  matchPassword(entered: string): Promise<boolean>;
}

// Schema
const UserSchema = new mongoose.Schema<IUser>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

// Pre-save hook: type `this` as IUser
UserSchema.pre("save", async function (this: IUser) {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Password compare method
UserSchema.methods.matchPassword = async function (entered: string) {
  return bcrypt.compare(entered, this.password);
};

// Export model
const UserModel: Model<IUser> = mongoose.model<IUser>("User", UserSchema);
export default UserModel;
