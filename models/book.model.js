import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      default: "https://via.placeholder.com/150",
      trim: true,
    },
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
    },
    author: {
      type: String,
      required: [true, "Author name is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Book price is required"],
      min: [0, "Price must be a positive number"],
    },
    desc: {
      type: String,
      required: [true, "Book description is required"],
      trim: true,
    },
    language: {
      type: String,
      required: [true, "Language is required"],
      trim: true,
    },
    stock: {
      type: Number,
      default: 0,
      min: [0, "Stock cannot be negative"],
    },
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);

export default Book;