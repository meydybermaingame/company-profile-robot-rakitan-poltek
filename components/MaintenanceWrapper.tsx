"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { fetchWebsiteSettings } from "@/lib/api";
import MaintenancePage from "@/components/MaintenancePage";

export default function MaintenanceWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const [isMaintenance, setIsMaintenance] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkMaintenance = async () => {
            const settings = await fetchWebsiteSettings();
            if (settings) {
                // Check if maintenance mode is on AND we are not in admin pages
                const isAdminPage = pathname?.startsWith("/adminrobotrakitan");
                setIsMaintenance(settings.maintenanceMode && !isAdminPage);
            }
            setIsLoading(false);
        };

        checkMaintenance();

        // Poll for changes every 10 seconds to keep clients in sync
        const interval = setInterval(checkMaintenance, 10000);

        return () => clearInterval(interval);
    }, [pathname]);

    if (isLoading) {
        return null; // or a loading spinner
    }

    if (isMaintenance) {
        return <MaintenancePage />;
    }

    return <>{children}</>;
}
