import User from "../models/user.model.js";
import Book from "../models/book.model.js";

//ADD TO CART
export const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { bookId } = req.params;

    if (!bookId) {
      return res.status(400).json({
        success: false,
        message: "BookId is required",
      });
    }

    const bookExists = await Book.findById(bookId);
    if (!bookExists) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    const user = await User.findById(userId);

    const alreadyAdded = user.cart.includes(bookId);
    if (alreadyAdded) {
      return res.status(200).json({
        success: true,
        message: "Book already in cart",
        cart: user.cart,
      });
    }

    user.cart.push(bookId);
    await user.save();

    res.status(200).json({
      success: true,
      message: "Book added to cart",
      cart: user.cart,
    });

  } catch (error) {
    console.error("Add to cart error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

//GET USER CART
export const getUserCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId)
      .populate("cart", "title author price imageUrl desc language stock")
      .select("cart");

    res.status(200).json({
      success: true,
      cart: user.cart,
    });

  } catch (error) {
    console.error("Get cart error:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};
