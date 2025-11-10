import Book from "../models/book.model.js";
import cloudinary from "../config/cloudinary.js";

//ADD BOOK
export const addBook = async (req, res) => {
  try {
    const { title, author, price, desc, language, stock } = req.body;

    if (
      !title ||
      !author ||
      !price ||
      !desc ||
      !language ||
      stock === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    let imageUrl = "https://via.placeholder.com/150";
    if (req.file) {
      try {
        const base64Image = `data:${
          req.file.mimetype
        };base64,${req.file.buffer.toString("base64")}`;

        const uploadResult = await cloudinary.uploader.upload(base64Image, {
          folder: "books",
        });

        imageUrl = uploadResult.secure_url;
      } catch (err) {
        console.error("Cloudinary upload error:", err);
        return res
          .status(500)
          .json({ success: false, message: "Image upload failed" });
      }
    }

    // Create book
    const newBook = await Book.create({
      imageUrl,
      title: title,
      author: author,
      price: price,
      desc: desc,
      language: language,
      stock: stock,
    });

    res.status(201).json({
      success: true,
      message: "Book added successfully",
      book: newBook,
    });
  } catch (error) {
    console.error("Error adding book:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

//  GET ALL BOOKS
export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: books.length,
      books,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// GET BOOK BY ID
export const getBookById = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    return res.status(200).json({
      success: true,
      book,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
