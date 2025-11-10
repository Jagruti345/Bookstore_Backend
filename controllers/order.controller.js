import User from "../models/user.model.js";
import Order from "../models/order.model.js";
import Book from "../models/book.model.js";

// PLACE ORDER
export const placeOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { books } = req.body; // [{ bookId, quantity }]

    if (!books?.length) {
      return res.status(400).json({ success: false, message: "No books provided" });
    }

    let totalPrice = 0;
    const orderedBooks = [];

    for (const { bookId, quantity = 1 } of books) {
      const book = await Book.findById(bookId);
      if (!book) return res.status(404).json({ success: false, message:`Book not found: ${bookId} `});

      if (book.stock < quantity) {
        return res.status(400).json({
          success: false,
          message: `Not enough stock for "${book.title}". Available: ${book.stock}`,
        });
      }

      totalPrice += book.price * quantity;
      orderedBooks.push(book._id);

      book.stock -= quantity;
      await book.save();
    }

    const order = await Order.create({
      user: userId,
      books: orderedBooks,
      totalPrice,
      status: "placed",
    });

    await User.findByIdAndUpdate(userId, { $push: { orders: order._id } });

    res.status(201).json({ success: true, message: "Order placed", order });
  } catch (err) {
    console.error("Order error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// GET ORDER HISTORY
export const getOrderHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await Order.find({ user: userId })
      .populate("books", "title author price coverImage")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });

  } catch (error) {
    console.error("Get order history error:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};
