import mongoose, { Document, Schema} from "mongoose";

export interface Publication extends Document{
    title: string;
    authors: string;
    journal: string;
    year: number;
    abstract: string;
    createdAt: Date;
}


const PublicationSchema = new Schema<Publication>({
  title: { type: String, required: true },
  authors: { type: String, required: true },
  journal: { type: String, required: true },
  year: { type: Number, required: true },
  abstract: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});


export default mongoose.models.Publication ||
  mongoose.model<Publication>("Publication", PublicationSchema);