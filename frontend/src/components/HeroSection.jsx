import React, { useState } from 'react';
import { Button } from './ui/button';
import { Search } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setSearchText } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () => {
    if (!query) return;
    dispatch(setSearchText(query));
    navigate("/browse");
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="relative w-full h-[90vh] flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1470&q=80"
          alt="job background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div> {/* Overlay */}
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center text-white max-w-3xl px-5"
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div
          className="px-4 py-2 bg-[#F83002] font-semibold rounded-full text-sm mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.5 } }}
        >
          #1 Job Portal in India
        </motion.div>

        {/* Hero Heading */}
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold leading-tight mb-4"
          variants={fadeUp}
        >
          Find, Apply & <span className="text-[#6A38C2]">Land Your Dream Job</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-lg md:text-xl mb-6"
          variants={fadeUp}
        >
          Thousands of opportunities from top companies. Build your profile, apply online, and track your applications seamlessly.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          className="flex w-full md:w-2/3 shadow-lg border border-gray-300 rounded-full overflow-hidden"
          whileHover={{ scale: 1.02 }}
          variants={fadeUp}
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jobs, companies, or skills"
            className="flex-grow px-5 py-3 outline-none border-none text-gray-800 text-lg"
          />
          <Button
            onClick={searchJobHandler}
            className="bg-[#6A38C2] text-white px-6 rounded-r-full hover:bg-[#5f32ad] transition-transform duration-150"
            whileTap={{ scale: 0.95 }}
          >
            <Search className="h-5 w-5" />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
