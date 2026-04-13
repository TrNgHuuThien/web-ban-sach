import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://hthientran10_db_user:A7CPX0hTyfNAOhgL@cluster0.4qqjguf.mongodb.net/bookStore");
    console.log("Kết nối MongoDB thành công");
  } catch (error) {
    console.error("Lỗi kết nối:", error);
  }
};

export default connectDB;