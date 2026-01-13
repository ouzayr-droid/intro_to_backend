import mongoose, {Schema} from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,         // supression des espaces
            minLength: 1,
            maxLength: 30
        },

        password: {
            type: String,
            required: true,
            unique: false,
            minLength: 6,
            maxLength: 50
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        }
    },

    {
        timestamps: true
    }
);

// avant de sauvegarder un mot de passe il faut le hash
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);

    next();
})

// comparaison de password pour vérifier correspondance avec doonnées dans DB
userSchema.methods.comparePassword = async function (password){
    return await bcrypt.compare(this.password, password);
}

export const User = mongoose.model("User", userSchema);