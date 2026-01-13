import mongoose from "mongoose";

const connectDB = async()=>{
    try {

        const connexionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`);
        console.log("Nous sommes connectés à MongoDB !"+connexionInstance.connection.host);

    } catch (error) {

        console.log("\n Une erreur s'est produite: "+error);
        process.exit(1);

    }
};

export default connectDB;