"use client";

import { useState, useEffect } from "react";
import { Card, CardBody, CardHeader } from "@nextui-org/card";
import { Button } from "@nextui-org/button";
import { Input } from "@nextui-org/input";
import { Select, SelectItem } from "@nextui-org/select";
import { motion } from "framer-motion";
import {
    getBackgroundItems,
    addBackgroundItem,
    deleteBackgroundItem,
    updateBackgroundItem,
    reorderBackgroundItem,
} from "@/lib/imageManager";
import type { BackgroundItem } from "@/types/admin";

export function BackgroundManager() {
    const [items, setItems] = useState<BackgroundItem[]>([]);
    const [newItem, setNewItem] = useState({ type: "image", content: "" });
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editContent, setEditContent] = useState("");

    useEffect(() => {
        loadItems();
    }, []);

    const loadItems = () => {
        setItems(getBackgroundItems());
    };

    const handleAdd = () => {
        if (newItem.content.trim()) {
            addBackgroundItem({
                type: newItem.type as "text" | "image" | "jsx",
                content: newItem.content,
            });
            setNewItem({ type: "image", content: "" });
            loadItems();
        }
    };

    const handleDelete = (id: number) => {
        if (confirm("Hapus item ini?")) {
            deleteBackgroundItem(id);
            loadItems();
        }
    };

    const handleEdit = (id: number, content: string) => {
        setEditingId(id);
        setEditContent(content);
    };

    const handleSaveEdit = (item: BackgroundItem) => {
        updateBackgroundItem(item.id, { ...item, content: editContent });
        setEditingId(null);
        setEditContent("");
        loadItems();
    };

    const handleMoveUp = (index: number) => {
        if (index > 0) {
            reorderBackgroundItem(index, index - 1);
            loadItems();
        }
    };

    const handleMoveDown = (index: number) => {
        if (index < items.length - 1) {
            reorderBackgroundItem(index, index + 1);
            loadItems();
        }
    };

    return (
        <div className="space-y-6">
            {/* Add New Item */}
            <Card className="bg-white/5 border border-white/10">
                <CardHeader className="text-white font-bold">
                    ➕ Tambah Background Item
                </CardHeader>
                <CardBody className="space-y-4">
                    <Select
                        label="Type"
                        value={newItem.type}
                        onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}
                        className="text-white"
                    >
                        <SelectItem key="image" value="image">Image URL</SelectItem>
                        <SelectItem key="text" value="text">Text</SelectItem>
                        <SelectItem key="jsx" value="jsx">JSX Content</SelectItem>
                    </Select>

                    <Input
                        label={newItem.type === "image" ? "Image URL" : "Content"}
                        placeholder={
                            newItem.type === "image"
                                ? "https://example.com/image.jpg"
                                : "Enter content"
                        }
                        value={newItem.content}
                        onChange={(e) => setNewItem({ ...newItem, content: e.target.value })}
                        className="text-white"
                    />

                    <Button color="primary" onClick={handleAdd}>
                        Tambah Item
                    </Button>
                </CardBody>
            </Card>

            {/* Items List */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">Background Items ({items.length})</h3>
                {items.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <Card className="bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                            <CardBody className="p-6">
                                <div className="flex gap-4">
                                    {/* Preview */}
                                    <div className="flex-shrink-0">
                                        {item.type === "image" ? (
                                            <img
                                                src={item.content}
                                                alt="Preview"
                                                className="w-24 h-24 object-cover rounded-lg"
                                                onError={(e) => {
                                                    (e.target as HTMLImageElement).src =
                                                        "https://via.placeholder.com/100?text=Error";
                                                }}
                                            />
                                        ) : (
                                            <div className="w-24 h-24 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 text-xs p-2 overflow-hidden">
                                                {item.content.substring(0, 30)}...
                                            </div>
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">
                                                    {item.type.toUpperCase()}
                                                </span>
                                                <p className="text-white font-semibold mt-2">Item #{item.id}</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="flat"
                                                    onClick={() => handleMoveUp(index)}
                                                    isDisabled={index === 0}
                                                >
                                                    ⬆️
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="flat"
                                                    onClick={() => handleMoveDown(index)}
                                                    isDisabled={index === items.length - 1}
                                                >
                                                    ⬇️
                                                </Button>
                                            </div>
                                        </div>

                                        {editingId === item.id ? (
                                            <div className="space-y-2">
                                                <Input
                                                    value={editContent}
                                                    onChange={(e) => setEditContent(e.target.value)}
                                                    className="text-white"
                                                />
                                                <div className="flex gap-2">
                                                    <Button size="sm" color="primary" onClick={() => handleSaveEdit(item)}>
                                                        💾 Simpan
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="flat"
                                                        onClick={() => setEditingId(null)}
                                                    >
                                                        ❌ Batal
                                                    </Button>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <p className="text-gray-300 text-sm mb-3 break-all">
                                                    {item.content}
                                                </p>
                                                <div className="flex gap-2">
                                                    <Button
                                                        size="sm"
                                                        color="warning"
                                                        variant="flat"
                                                        onClick={() => handleEdit(item.id, item.content)}
                                                    >
                                                        ✏️ Edit
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        color="danger"
                                                        variant="flat"
                                                        onClick={() => handleDelete(item.id)}
                                                    >
                                                        🗑️ Hapus
                                                    </Button>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </CardBody>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
