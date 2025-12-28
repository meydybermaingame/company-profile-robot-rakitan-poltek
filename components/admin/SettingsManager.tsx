"use client";

import { useState, useEffect } from "react";
import { Card, CardBody, CardHeader } from "@nextui-org/card";
import { Button } from "@nextui-org/button";
import { Input, Textarea } from "@nextui-org/input";
import { Switch } from "@nextui-org/switch";
import { fetchWebsiteSettings, updateWebsiteSettings } from "@/lib/api";
import type { WebsiteSettings } from "@/types/admin";

export function SettingsManager() {
    const [settings, setSettings] = useState<WebsiteSettings>({
        name: "",
        description: "",
        email: "",
        whatsapp1: "",
        whatsapp2: "",
        maintenanceMode: false,
    });
    const [isSaved, setIsSaved] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        setIsLoading(true);
        const data = await fetchWebsiteSettings();
        if (data) {
            setSettings(data);
        }
        setIsLoading(false);
    };

    const handleSave = async () => {
        const success = await updateWebsiteSettings(settings);
        if (success) {
            setIsSaved(true);
            setTimeout(() => setIsSaved(false), 3000);
        } else {
            alert("Gagal menyimpan settings!");
        }
    };

    const handleReset = async () => {
        if (confirm("Reset ke pengaturan default?")) {
            // Default settings
            const defaults: WebsiteSettings = {
                name: "Robot Rakitan",
                description: "Jasa Pembuatan Robot, IoT, dan Aplikasi - Cepat, Murah, dan Hasil Maksimal.",
                email: "info@robotrakitan.com",
                whatsapp1: "628889665831",
                whatsapp2: "62895393971871",
                maintenanceMode: false,
            };
            const success = await updateWebsiteSettings(defaults);
            if (success) {
                setSettings(defaults);
                alert("Pengaturan telah direset.");
            }
        }
    };

    if (isLoading) {
        return <div className="text-white p-4">Loading settings...</div>;
    }

    return (
        <div className="space-y-6">
            <Card className="bg-white/5 border border-white/10">
                <CardHeader className="text-white font-bold">⚙️ Pengaturan Website</CardHeader>
                <CardBody className="space-y-4">
                    <Input
                        label="Nama Website"
                        placeholder="Robot Rakitan"
                        value={settings.name}
                        onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                        className="text-white"
                    />

                    <Textarea
                        label="Deskripsi"
                        placeholder="Deskripsi singkat tentang website..."
                        value={settings.description}
                        onChange={(e) => setSettings({ ...settings, description: e.target.value })}
                        className="text-white"
                        minRows={2}
                    />

                    <Input
                        label="Email"
                        placeholder="info@robotrakitan.com"
                        type="email"
                        value={settings.email}
                        onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                        className="text-white"
                    />

                    <Input
                        label="WhatsApp 1"
                        placeholder="628889665831"
                        value={settings.whatsapp1}
                        onChange={(e) => setSettings({ ...settings, whatsapp1: e.target.value })}
                        className="text-white"
                        description="Format: 628889665831 (tanpa +)"
                    />

                    <Input
                        label="WhatsApp 2"
                        placeholder="62895393971871"
                        value={settings.whatsapp2}
                        onChange={(e) => setSettings({ ...settings, whatsapp2: e.target.value })}
                        className="text-white"
                        description="Format: 62895393971871 (tanpa +)"
                    />

                    <div className="py-4 border-t border-white/10 border-b mb-4">
                        <Switch
                            isSelected={settings.maintenanceMode}
                            onValueChange={(isSelected) => setSettings({ ...settings, maintenanceMode: isSelected })}
                            color="danger"
                            classNames={{
                                label: "text-white font-semibold",
                            }}
                        >
                            Mode Maintenance (Situs Sedang Perbaikan)
                        </Switch>
                        <p className="text-gray-400 text-sm mt-2">
                            Jika diaktifkan, pengunjung akan melihat halaman "Undergoing Maintenance".
                            Admin tetap bisa mengakses dashboard.
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <Button color="primary" onClick={handleSave}>
                            {isSaved ? "✅ Tersimpan!" : "💾 Simpan Perubahan"}
                        </Button>
                        <Button color="warning" variant="flat" onClick={handleReset}>
                            🔄 Reset ke Default
                        </Button>
                    </div>

                    {isSaved && (
                        <div className="bg-green-500/20 border border-green-500/30 text-green-400 p-3 rounded-lg">
                            ✅ Pengaturan berhasil disimpan! Perubahan akan segera diterapkan ke seluruh pengunjung.
                        </div>
                    )}
                </CardBody>
            </Card>

            {/* Preview */}
            <Card className="bg-blue-500/10 border border-blue-500/30">
                <CardHeader className="text-white font-bold">👁️ Preview Kontak</CardHeader>
                <CardBody className="text-gray-300 space-y-2">
                    <p>📱 WhatsApp 1: +{settings.whatsapp1}</p>
                    <p>📱 WhatsApp 2: +{settings.whatsapp2}</p>
                    <p>📧 Email: {settings.email}</p>
                    <p>🌐 Nama: {settings.name}</p>
                    <p className="text-sm text-gray-400 pt-2">💡 {settings.description}</p>
                </CardBody>
            </Card>
        </div>
    );
}
