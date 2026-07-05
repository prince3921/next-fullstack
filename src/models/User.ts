import mongoose,{Schema,Document} from "mongoose";


export interface Message extends Document{
    content:string;
    createdAt:Date
}

export interface User extends Document{
    username:string;
    email:string;
    password:string;
    isValidated:boolean;
    isAcceptingMessage:boolean;
    messages:Message[];
    verifyCode:string;
    verifyCodeExpiry:Date
}

const MessageSchema:Schema<Message>=new Schema({
    content:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        required:true,
        default:Date.now
    }
})



const UserSchema:Schema<User>=new Schema({
    username:{
        type:String,
        required:[true,"Username is required"],
        unique:true,
        trim:true,
        // match regex
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
        // match regex 
    },
    password:{
        type:String,
        required:[true,"Password is required"]
    },
    isValidated:{
        type:Boolean,
        default:false
    },
    isAcceptingMessage:{
        type:Boolean,
        default:false
    },
    verifyCode:{
        type:String,
        default:"0000"
    },
    verifyCodeExpiry:{
        type:Date,
        default:Date.now()
    },
    messages:[MessageSchema]
})



const UserModel=(mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User",UserSchema)

export default UserModel;





