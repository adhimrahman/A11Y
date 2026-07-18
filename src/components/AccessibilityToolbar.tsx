"use client";

import { useEffect, useState } from "react";

type FontSize = "sm" | "md" | "lg" | "xl";

const STORAGE_KEY = "a11y-fontSize";

export default function AccessibilityToolbar() {
    const [fontSize, setFontSize] = useState<FontSize>(() => {
        if (typeof window === "undefined") return "md";
        const saved = localStorage.getItem(STORAGE_KEY);
        return (saved as FontSize) ?? "md";
    });

    useEffect(() => {
        document.documentElement.dataset.fontSize = fontSize;
        localStorage.setItem(STORAGE_KEY, fontSize);
    }, [fontSize]);

    return (
        <div className="fixed bottom-4 right-4 border rounded-xl bg-black shadow p-3 space-y-2">
            <p className="text-sm font-medium">A11y Toolbar</p>

            <label className="text-sm block">
                Ukuran teks:
                <select
                    className="ml-2 border rounded px-2 py-1 bg-black"
                    value={fontSize}
                    onChange={(e) => setFontSize(e.target.value as FontSize)}
                >
                    <option value="sm">Kecil</option>
                    <option value="md">Normal</option>
                    <option value="lg">Besar</option>
                    <option value="xl">Ekstra besar</option>
                </select>
            </label>
        </div>
    );
}