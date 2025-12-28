"use client";

import React from 'react';
import { motion } from 'framer-motion';

export const WavingRobot = () => {
    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <svg
                width="210"
                height="210"
                viewBox="0 0 200 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto"
            >
                {/* Robot Body */}
                <motion.g
                    animate={{
                        y: [0, -5, 0],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    {/* Head */}
                    <rect x="60" y="40" width="80" height="60" rx="10" fill="url(#robotGradient)" stroke="#3B82F6" strokeWidth="3" />

                    {/* Antenna */}
                    <line x1="100" y1="40" x2="100" y2="25" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="100" cy="20" r="5" fill="#60A5FA" />

                    {/* Eyes */}
                    <motion.circle
                        cx="80"
                        cy="60"
                        r="8"
                        fill="#60A5FA"
                        animate={{
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatDelay: 0.5
                        }}
                    />
                    <motion.circle
                        cx="120"
                        cy="60"
                        r="8"
                        fill="#60A5FA"
                        animate={{
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatDelay: 0.5
                        }}
                    />

                    {/* Mouth */}
                    <path
                        d="M 80 80 Q 100 90 120 80"
                        stroke="#3B82F6"
                        strokeWidth="3"
                        strokeLinecap="round"
                        fill="none"
                    />

                    {/* Body */}
                    <rect x="50" y="110" width="100" height="80" rx="15" fill="url(#robotGradient)" stroke="#3B82F6" strokeWidth="3" />

                    {/* Chest Panel */}
                    <rect x="70" y="130" width="60" height="40" rx="5" fill="#1E3A8A" opacity="0.3" />
                    <circle cx="100" cy="150" r="8" fill="#60A5FA" />

                    {/* Left Arm (Static) */}
                    <motion.g
                        animate={{
                            rotate: [0, 5, 0],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        style={{ originX: '45px', originY: '120px' }}
                    >
                        <rect x="30" y="120" width="20" height="50" rx="10" fill="url(#robotGradient)" stroke="#3B82F6" strokeWidth="2" />
                        <circle cx="40" cy="175" r="8" fill="#60A5FA" />
                    </motion.g>

                    {/* Right Arm (Waving) */}
                    <motion.g
                        animate={{
                            rotate: [0, -45, 0, -45, 0],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        style={{ originX: '155px', originY: '120px' }}
                    >
                        <rect x="150" y="120" width="20" height="50" rx="10" fill="url(#robotGradient)" stroke="#3B82F6" strokeWidth="2" />
                        {/* Hand */}
                        <motion.g
                            animate={{
                                rotate: [0, 20, 0, 20, 0],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            style={{ originX: '160px', originY: '175px' }}
                        >
                            <circle cx="160" cy="175" r="8" fill="#60A5FA" />
                            <line x1="155" y1="175" x2="150" y2="180" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
                            <line x1="160" y1="175" x2="158" y2="183" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
                            <line x1="165" y1="175" x2="166" y2="183" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
                        </motion.g>
                    </motion.g>

                    {/* Legs */}
                    <rect x="65" y="190" width="25" height="40" rx="8" fill="url(#robotGradient)" stroke="#3B82F6" strokeWidth="2" />
                    <rect x="110" y="190" width="25" height="40" rx="8" fill="url(#robotGradient)" stroke="#3B82F6" strokeWidth="2" />

                    {/* Feet */}
                    <ellipse cx="77.5" cy="235" rx="15" ry="8" fill="#1E3A8A" />
                    <ellipse cx="122.5" cy="235" rx="15" ry="8" fill="#1E3A8A" />
                </motion.g>

                {/* Gradient Definition */}
                <defs>
                    <linearGradient id="robotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.1" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Floating particles around robot */}
            <motion.div
                className="absolute top-10 left-10 w-2 h-2 bg-blue-400 rounded-full"
                animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 1, 0.3],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
            <motion.div
                className="absolute top-20 right-10 w-3 h-3 bg-purple-400 rounded-full"
                animate={{
                    y: [0, -15, 0],
                    opacity: [0.3, 1, 0.3],
                }}
                transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                }}
            />
            <motion.div
                className="absolute bottom-20 left-20 w-2 h-2 bg-cyan-400 rounded-full"
                animate={{
                    y: [0, -10, 0],
                    opacity: [0.3, 1, 0.3],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                }}
            />
        </div>
    );
};
