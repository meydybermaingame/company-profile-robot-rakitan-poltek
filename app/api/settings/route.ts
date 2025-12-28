import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'settings.json');

// Helper to read data
function getSettings() {
    try {
        if (!fs.existsSync(dataFilePath)) {
            // Return default if file doesn't exist
            return {
                name: "Robot Rakitan",
                description: "Jasa Pembuatan Robot, IoT, dan Aplikasi - Cepat, Murah, dan Hasil Maksimal.",
                email: "info@robotrakitan.com",
                whatsapp1: "628889665831",
                whatsapp2: "62895393971871",
                maintenanceMode: false
            };
        }
        const fileContent = fs.readFileSync(dataFilePath, 'utf8');
        return JSON.parse(fileContent);
    } catch (error) {
        console.error('Error reading settings:', error);
        return null;
    }
}

// Helper to save data
function saveSettings(settings: any) {
    try {
        // Ensure directory exists
        const dir = path.dirname(dataFilePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(dataFilePath, JSON.stringify(settings, null, 4));
        return true;
    } catch (error) {
        console.error('Error saving settings:', error);
        return false;
    }
}

export async function GET() {
    const settings = getSettings();
    if (!settings) {
        return NextResponse.json({ error: 'Failed to load settings' }, { status: 500 });
    }
    return NextResponse.json(settings);
}

export async function POST(request: Request) {
    try {
        const newSettings = await request.json();
        const success = saveSettings(newSettings);

        if (!success) {
            return NextResponse.json({ error: 'Failed to save settings' }, { status: 500 });
        }

        return NextResponse.json({ success: true, settings: newSettings });
    } catch (error) {
        return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }
}
