import mongoose, { Schema } from "mongoose";

//оптсывает структуру данных для TS
export interface IMovie {
  _id: string;
  title: string;
  director: string;
  year: number;
  genre?: string;
}

export interface IMovieDocument extends Omit<IMovie, '_id'>, Document {}

//описывает структуру документа для MongoDB
const movieSchema = new Schema<IMovieDocument>({
    title: {type: String, required: true},
    director: {type: String, required: true},
    year: {type: Number, required: true},
    genre: {type: String}
}, {
    versionKey: false,
});

export const Movie = mongoose.model <IMovieDocument>('Movie', movieSchema);