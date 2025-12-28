"use client";

import React, { useEffect, useState } from "react";
import LogoLoop from "./LogoLoop";
import { getTechnologies } from "@/lib/imageManager";
import type { Technology } from "@/types/admin";

export const Trusted = () => {
    const [logoLoopItems, setLogoLoopItems] = useState<Array<{ src: string; alt: string; title: string }>>([]);

    useEffect(() => {
        const techs = getTechnologies();
        // Convert to LogoLoop format
        const items = techs.map(tech => ({
            src: tech.logo,
            alt: tech.name,
            title: tech.name
        }));
        setLogoLoopItems(items);
    }, []);

    return (
        <section className="w-full px-8 md:px-16 my-16 py-16 bg-white/5 backdrop-blur-md border border-white/10 rounded-[3rem]">
            <div className="w-full text-center">
                <h3 className="text-xl font-semibold text-white mb-10 uppercase tracking-widest">
                    Didukung Oleh Teknologi Terbaik
                </h3>

                {logoLoopItems.length > 0 && (
                    <LogoLoop
                        logos={logoLoopItems}
                        speed={40}
                        direction="left"
                        logoHeight={48}
                        gap={60}
                        hoverSpeed={0}
                        scaleOnHover
                        pauseOnHover
                        ariaLabel="Technology partners"
                    />
                )}
            </div>
        </section>
    );
};

export default Trusted;
