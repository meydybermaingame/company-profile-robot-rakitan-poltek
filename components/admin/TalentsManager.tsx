"use client";

import { useState, useEffect } from "react";
import { Card, CardBody, CardHeader } from "@nextui-org/card";
import { Button } from "@nextui-org/button";
import { Input, Textarea } from "@nextui-org/input";
import { motion } from "framer-motion";
import { getTalents, addTalent, deleteTalent, updateTalent } from "@/lib/imageManager";
import type { Talent } from "@/types/admin";

export function TalentsManager() {
    const [talents, setTalents] = useState<Talent[]>([]);
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [formData, setFormData] = useState<Partial<Talent>>({
        name: "",
        role: "",
        image: "",
        desc: "",
        instagram: "",
        twitter: "",
        linkedin: "",
    });

    useEffect(() => {
        loadTalents();
    }, []);

    const loadTalents = () => {
        setTalents(getTalents());
    };

    const handleSubmit = () => {
        if (formData.name && formData.role && formData.image && formData.desc) {
            if (editingId) {
                updateTalent(editingId, { ...formData, id: editingId } as Talent);
                setEditingId(null);
            } else {
                addTalent(formData as Omit<Talent, "id">);
                setIsAdding(false);
            }
            resetForm();
            loadTalents();
        }
    };

    const handleEdit = (talent: Talent) => {
        setFormData(talent);
        setEditingId(talent.id);
        setIsAdding(false);
    };

    const handleDelete = (id: number) => {
        if (confirm("Hapus talent ini?")) {
            deleteTalent(id);
            loadTalents();
        }
    };

    const resetForm = () => {
        setFormData({
            name: "",
            role: "",
            image: "",
            desc: "",
            instagram: "",
            twitter: "",
            linkedin: "",
        });
    };

    const handleCancel = () => {
        setIsAdding(false);
        setEditingId(null);
        resetForm();
    };

    return (
        <div className="space-y-6">
            {/* Add/Edit Form */}
            {(isAdding || editingId) && (
                <Card className="bg-white/5 border border-white/10">
                    <CardHeader className="text-white font-bold">
                        {editingId ? "✏️ Edit Talent" : "➕ Tambah Talent"}
                    </CardHeader>
                    <CardBody className="space-y-4">
                        <Input
                            label="Nama"
                            placeholder="Jerome Polin Sijabat"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="text-white"
                        />
                        <Input
                            label="Role/Posisi"
                            placeholder="Founder & CEO"
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            className="text-white"
                        />
                        <Input
                            label="URL Foto"
                            placeholder="https://example.com/photo.jpg"
                            value={formData.image}
                            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                            className="text-white"
                        />
                        {formData.image && (
                            <img
                                src={formData.image}
                                alt="Preview"
                                className="w-32 h-32 object-cover rounded-lg"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src =
                                        "https://via.placeholder.com/150?text=Error";
                                }}
                            />
                        )}
                        <Textarea
                            label="Deskripsi"
                            placeholder="Ceritakan tentang talent ini..."
                            value={formData.desc}
                            onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                            className="text-white"
                            minRows={3}
                        />
                        <Input
                            label="Instagram (opsional)"
                            placeholder="https://instagram.com/username"
                            value={formData.instagram}
                            onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                            className="text-white"
                        />
                        <Input
                            label="Twitter (opsional)"
                            placeholder="https://twitter.com/username"
                            value={formData.twitter}
                            onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                            className="text-white"
                        />
                        <Input
                            label="LinkedIn (opsional)"
                            placeholder="https://linkedin.com/in/username"
                            value={formData.linkedin}
                            onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                            className="text-white"
                        />
                        <div className="flex gap-2">
                            <Button color="primary" onClick={handleSubmit}>
                                💾 {editingId ? "Update" : "Tambah"}
                            </Button>
                            <Button variant="flat" onClick={handleCancel}>
                                ❌ Batal
                            </Button>
                        </div>
                    </CardBody>
                </Card>
            )}

            {/* Add Button */}
            {!isAdding && !editingId && (
                <Button color="primary" size="lg" onClick={() => setIsAdding(true)}>
                    ➕ Tambah Talent Baru
                </Button>
            )}

            {/* Talents List */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">Daftar Talents ({talents.length})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {talents.map((talent, index) => (
                        <motion.div
                            key={talent.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Card className="bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                                <CardBody className="p-6">
                                    <div className="flex gap-4">
                                        <img
                                            src={talent.image}
                                            alt={talent.name}
                                            className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src =
                                                    "https://via.placeholder.com/100?text=Error";
                                            }}
                                        />
                                        <div className="flex-1">
                                            <h4 className="text-white font-bold text-lg">{talent.name}</h4>
                                            <p className="text-blue-400 text-sm mb-2">{talent.role}</p>
                                            <p className="text-gray-400 text-sm line-clamp-2 mb-3">
                                                {talent.desc}
                                            </p>
                                            <div className="flex gap-2">
                                                <Button
                                                    size="sm"
                                                    color="warning"
                                                    variant="flat"
                                                    onClick={() => handleEdit(talent)}
                                                >
                                                    ✏️ Edit
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    color="danger"
                                                    variant="flat"
                                                    onClick={() => handleDelete(talent.id)}
                                                >
                                                    🗑️ Hapus
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </CardBody>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
