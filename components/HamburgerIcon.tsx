"use client";

import { motion } from "framer-motion";

interface HamburgerIconProps {
    isOpen: boolean;
}

export const HamburgerIcon = ({ isOpen }: HamburgerIconProps) => {
    return (
        <div className="w-6 h-6 flex flex-col justify-center items-center gap-1.5">
            {/* Top Line */}
            <motion.span
                className="w-6 h-0.5 bg-white rounded-full"
                animate={{
                    rotate: isOpen ? 45 : 0,
                    y: isOpen ? 8 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
            />

            {/* Middle Line */}
            <motion.span
                className="w-6 h-0.5 bg-white rounded-full"
                animate={{
                    opacity: isOpen ? 0 : 1,
                    x: isOpen ? -20 : 0,
                }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
            />

            {/* Bottom Line */}
            <motion.span
                className="w-6 h-0.5 bg-white rounded-full"
                animate={{
                    rotate: isOpen ? -45 : 0,
                    y: isOpen ? -8 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
            />
        </div>
    );
};
