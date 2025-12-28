"use client";

import { Link } from "@nextui-org/link";
import { InstagramIcon, TwitterIcon, LinkedInIcon } from "@/components/icons";
import { useEffect, useState } from "react";
import { getTalents } from "@/lib/imageManager";
import type { Talent } from "@/types/admin";

export const Talents = () => {
    const [talents, setTalents] = useState<Talent[]>([]);

    useEffect(() => {
        const loadedTalents = getTalents();
        setTalents(loadedTalents);
    }, []);

    return (
        <section className="w-full py-20 bg-transparent" id="talents">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-12">
                    <h2 className="text-4xl font-bold text-white mb-4">Our Talents (2025)</h2>
                    <p className="text-gray-400 max-w-2xl">
                        Whether you have a question about talents, pricing, portfolio, or anything else, our team is ready to answer all your queries.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {talents.map((talent, index) => (
                        <div
                            key={talent.id}
                            className="relative h-[400px] rounded-2xl overflow-hidden shadow-lg"
                        >
                            <img
                                src={talent.image}
                                alt={talent.name}
                                className="w-full h-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80" />

                            <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                                <h3 className="text-2xl font-bold mb-1">{talent.name}</h3>
                                <p className="text-blue-300 font-semibold text-sm mb-2">{talent.role}</p>
                                <p className="text-gray-300 text-sm mb-4 line-clamp-3">{talent.desc}</p>

                                <div className="flex gap-4">
                                    {talent.instagram && (
                                        <Link href={talent.instagram} className="text-white hover:text-blue-400">
                                            <InstagramIcon size={20} />
                                        </Link>
                                    )}
                                    {talent.twitter && (
                                        <Link href={talent.twitter} className="text-white hover:text-blue-400">
                                            <TwitterIcon size={20} />
                                        </Link>
                                    )}
                                    {talent.linkedin && (
                                        <Link href={talent.linkedin} className="text-white hover:text-blue-400">
                                            <LinkedInIcon size={20} />
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Talents;
