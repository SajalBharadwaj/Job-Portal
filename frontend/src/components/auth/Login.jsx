import React, { useEffect, useState } from 'react';
import Navbar from '../shared/Navbar';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { RadioGroup } from '../ui/radio-group';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { setAuthUser, setLoading } from '@/redux/authSlice';
import { Loader2, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const [input, setInput] = useState({
        email: "",
        password: "",
        role: ""
    });
    const [showPassword, setShowPassword] = useState(false);
    const { loading, authUser } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            dispatch(setLoading(true));
            const res = await axios.post("https://jobportal-youtube.onrender.com/api/v1/user/login", input, {
                headers: { 'Content-Type': 'application/json' },
                withCredentials: true
            });
            if (res.data.success) {
                dispatch(setAuthUser(res.data.user));
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            dispatch(setLoading(false));
        }
    }

    useEffect(() => {
        if(authUser?.role === 'recruiter'){
            navigate("/admin/companies");
        }else if(authUser?.role === 'student'){
            navigate("/");
        }
    }, [authUser, navigate]);

    return (
        <>
            <Navbar />
            <div className="relative w-full min-h-[90vh] flex items-center justify-center bg-gray-100">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img 
                        src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1470&q=80" 
                        alt="login background" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60"></div> {/* overlay */}
                </div>

                {/* Form */}
                <motion.form 
                    onSubmit={submitHandler} 
                    className='relative z-10 w-full max-w-md p-6 rounded-lg bg-white/90 backdrop-blur-md shadow-lg'
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <h1 className='font-bold text-2xl mb-6 text-center'>Login to JobPortal</h1>

                    <div className='my-3'>
                        <Label>Email</Label>
                        <Input
                            type="email"
                            name="email"
                            value={input.email}
                            onChange={changeEventHandler}
                            placeholder="example@gmail.com"
                        />
                    </div>

                    <div className='my-3 relative'>
                        <Label>Password</Label>
                        <Input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={input.password}
                            onChange={changeEventHandler}
                            placeholder="********"
                        />
                        <span 
                            className="absolute right-3 top-9 cursor-pointer text-gray-500"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff /> : <Eye />}
                        </span>
                    </div>

                    <RadioGroup className="flex items-center gap-4 my-4">
                        <div className="flex items-center space-x-2">
                            <input
                                type="radio"
                                name="role"
                                value="student"
                                checked={input.role === 'student'}
                                onChange={changeEventHandler}
                            />
                            <Label htmlFor="r1">Student</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <input
                                type="radio"
                                name="role"
                                value="recruiter"
                                checked={input.role === 'recruiter'}
                                onChange={changeEventHandler}
                            />
                            <Label htmlFor="r2">Recruiter</Label>
                        </div>
                    </RadioGroup>

                    {loading ? (
                        <Button className='w-full flex justify-center items-center gap-2 my-4'>
                            <Loader2 className='animate-spin h-5 w-5' /> Please wait
                        </Button>
                    ) : (
                        <Button type="submit" className='w-full my-4 bg-[#6A38C2] hover:bg-[#5f32ad] text-white'>
                            Login
                        </Button>
                    )}

                    <p className='text-center text-sm mt-3'>
                        Don't have an account? 
                        <Link to="/signup" className='text-blue-500 underline ml-1'>Signup</Link>
                    </p>
                </motion.form>
            </div>
        </>
    )
}

export default Login;
