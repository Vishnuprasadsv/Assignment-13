import mongoose from "mongoose";

const url = "mongodb+srv://vishnusvprasad:vishnu123@cluster0.mnbdvyp.mongodb.net/sample_mflix";

const dbFunction = async () => {

        await mongoose.connect(url);
        console.log("Mongoose connected successfully");
   
}

export { dbFunction };