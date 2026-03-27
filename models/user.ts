import mongoose, { Schema } from "mongoose";

export interface IUser {
    _id: string,
    name: string,
    age: number,
    isOnline: boolean
}

export interface IUserDocument extends Omit<IUser, '_id'>, Document {}

const userSchema = new Schema<IUserDocument>({
    name: {type: String, required: true},
    age: {type: Number, required: true},
    isOnline: {type: Boolean, required: true}
}, {
     versionKey: false,
}
)

export const User = mongoose.model<IUserDocument>('User', userSchema)