"use client";

import { useState, useEffect } from "react";
import { Card, CardBody, CardHeader } from "@nextui-org/card";
import { Button } from "@nextui-org/button";
import { Input } from "@nextui-org/input";
import { motion } from "framer-motion";
import { getTechnologies, addTechnology, deleteTechnology } from "@/lib/imageManager";
import type { Technology } from "@/types/admin";

export function TechnologiesManager() {
    const [technologies, setTechnologies] = useState<Technology[]>([]);
    const [isAdding, setIsAdding] = useState(false);
    const [formData, setFormData] = useState({ name: "", logo: "" });

    useEffect(() => {
        loadTechnologies();
    }, []);

    const loadTechnologies = () => {
        setTechnologies(getTechnologies());
    };

    const handleSubmit = () => {
        if (formData.name && formData.logo) {
            addTechnology(formData);
            setFormData({ name: "", logo: "" });
            setIsAdding(false);
            loadTechnologies();
        }
    };

    const handleDelete = (id: number) => {
        if (confirm("Hapus teknologi ini?")) {
            deleteTechnology(id);
            loadTechnologies();
        }
    };

    return (
        <div className="space-y-6">
            {/* Add Form */}
            {isAdding && (
                <Card className="bg-white/5 border border-white/10">
                    <CardHeader className="text-white font-bold">
                        ➕ Tambah Teknologi/Logo
                    </CardHeader>
                    <CardBody className="space-y-4">
                        <Input
                            label="Nama Teknologi"
                            placeholder="React, Arduino, PHP, dll"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="text-white"
                        />
                        <Input
                            label="URL Logo"
                            placeholder="https://example.com/logo.svg"
                            value={formData.logo}
                            onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                            className="text-white"
                        />
                        {formData.logo && (
                            <div className="bg-white p-4 rounded-lg inline-block">
                                <img
                                    src={formData.logo}
                                    alt="Preview"
                                    className="h-16 object-contain"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src =
                                            "https://via.placeholder.com/100?text=Error";
                                    }}
                                />
                            </div>
                        )}
                        <div className="flex gap-2">
                            <Button color="primary" onClick={handleSubmit}>
                                💾 Tambah
                            </Button>
                            <Button variant="flat" onClick={() => setIsAdding(false)}>
                                ❌ Batal
                            </Button>
                        </div>
                    </CardBody>
                </Card>
            )}

            {/* Add Button */}
            {!isAdding && (
                <Button color="primary" size="lg" onClick={() => setIsAdding(true)}>
                    ➕ Tambah Teknologi Baru
                </Button>
            )}

            {/* Technologies Grid */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">
                    Daftar Teknologi ({technologies.length})
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {technologies.map((tech, index) => (
                        <motion.div
                            key={tech.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Card className="bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                                <CardBody className="p-4 text-center">
                                    <div className="bg-white rounded-lg p-4 mb-3">
                                        <img
                                            src={tech.logo}
                                            alt={tech.name}
                                            className="h-16 w-full object-contain"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src =
                                                    "https://via.placeholder.com/100?text=Error";
                                            }}
                                        />
                                    </div>
                                    <p className="text-white font-semibold mb-3">{tech.name}</p>
                                    <Button
                                        size="sm"
                                        color="danger"
                                        variant="flat"
                                        fullWidth
                                        onClick={() => handleDelete(tech.id)}
                                    >
                                        🗑️ Hapus
                                    </Button>
                                </CardBody>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
