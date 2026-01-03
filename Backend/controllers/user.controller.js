import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const register = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, password, role } = req.body;
        if (!fullname || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        };
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({
                message: 'User already exist with this email.',
                success: false,
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({
            fullname,
            email,
            phoneNumber,
            password: hashedPassword,
            role,

        });
        return res.status(201).json({
            message: "Account created succesfully",
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}
export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Something is missing",
                success: false,
            });
        };
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: "incorrect email or password",
                success: false,
            })
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "incorrect email or password",
            })
        };
        // check role is correct or not 
        if (role === user.role) {
            return res.status(400).json({
                message: "Account does't exits with current role",
            })
        };
        const tokenData = {
            userId: user._id
        }

        const token = await jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });

        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        }
        return res.status(200).cookie("token", {
            maxAge: 1 * 24 * 60 * 1000, httpsOnly: true,
            message: `Welcome back ${user.fullname}`,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}

export const logout = async (req, res) => {
    try {
        return res.status(200).cookie("token", "", { maxAge: 0 }).json({
            message: "Logged out successfully",
        })
    } catch (error) {
        console.log(error);
    }
}
export const updateProfile = async(req, res) => {
    try {
        const { fullname, email, phoneNumber, bio, skills } = req.body;
        const file = req.file;
        if (!fullname || !email || !phoneNumber || !bio || !skills) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
            // cloudinary ayega idhar 
        };
        const skillsArray = skills.split(",");
        const userId = req.id; //middleware authtication 
        let user = await User.findByid(userid);
        if (!user) {
            return res.status(400).json({
                message: "User not found",
            })
        }
        // updating data
        user.fullname = fullname,
            user.email = email,
            user.phoneNumber = phoneNumber,
            user.profil.bio = bio,
            user.profil.skills = skillsArray
        // resume comes later here....
        await user.save();
        user = { 
            _id:user._id,
            fullname:user.fullname,
            email:user.email,
            phoneNumber: user.phoneNumber,
            role:user.role,
            profile:user.profile
         }
             
         return res.status(200).json({
            message:"Profil updated successfully",
            user,
            success:true
         })
    } catch (error) {
        console.log(error);
    }
}