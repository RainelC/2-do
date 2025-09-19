import mongoose, { Document, Schema } from "mongoose";

export interface ToDo extends Document {
  id: string;
  title: string;
  content: string;
  date: Date;
  completed: boolean;
}

const toDoSchema = new Schema<ToDo>({
  title: { type: String, required: true },
  content: { type: String, required: true},
  date: { type: Date, required: true },
  completed: { type: Boolean, required: false, default: false },
});

export default mongoose.model<ToDo>("ToDo", toDoSchema);