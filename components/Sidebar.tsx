"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@nextui-org/button";
import { Link } from "@nextui-org/link";
import NextLink from "next/link";
import { siteConfig } from "@/config/site";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
    return (
        <>
            {/* Backdrop Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                        onClick={onClose}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: -320 }}
                        animate={{ x: 0 }}
                        exit={{ x: -320 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed left-0 top-0 h-full w-80 bg-gradient-to-b from-gray-900 to-black border-r border-white/10 shadow-2xl z-50 overflow-y-auto"
                    >
                        <div className="p-6 flex flex-col h-full">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-2xl font-bold text-white">Menu</h2>
                                <button
                                    onClick={onClose}
                                    className="text-white/60 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg"
                                    aria-label="Close menu"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-6 w-6"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>

                            {/* Navigation Items */}
                            <nav className="flex-1 space-y-2">
                                {siteConfig.navItems.map((item, index) => (
                                    <motion.div
                                        key={item.href}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <NextLink
                                            href={item.href}
                                            onClick={onClose}
                                            className="flex items-center gap-3 px-4 py-3 text-white hover:bg-white/10 rounded-lg transition-all duration-200 group"
                                        >
                                            <span className="text-lg group-hover:scale-110 transition-transform">
                                                {getIconForItem(item.label)}
                                            </span>
                                            <span className="font-medium group-hover:text-blue-400 transition-colors">
                                                {item.label}
                                            </span>
                                        </NextLink>
                                    </motion.div>
                                ))}
                            </nav>

                            {/* Divider */}
                            <div className="my-6 border-t border-white/10"></div>

                            {/* Sign In Admin Button */}

                            {/* Footer */}
                            <div className="mt-6 pt-4 border-t border-white/10">
                                <p className="text-xs text-white/40 text-center">
                                    © 2024 Robot Rakitan
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

// Helper function to get icons for menu items
function getIconForItem(label: string): string {
    const icons: { [key: string]: string } = {
        "Home": "🏠",
        "Layanan": "📋",
        "Tentang": "ℹ️",
        "Kontak": "📞",
        "Talents": "👥",
    };
    return icons[label] || "📄";
}
