import mongoose from "mongoose";

const connectAtlas = async () => {
  try {
    const conn = await mongoose.createConnection('mongodb+srv://kieu:123@cluster0.uhojky4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
      useUnifiedTopology: true,
      useNewUrlParser: true
    });
    console.log("MongoDB Atlas Connected");
    return conn;
  } catch (error) {
    console.log(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectAtlas;
