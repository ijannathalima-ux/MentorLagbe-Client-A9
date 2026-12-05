"use client";

import {
    createContext,
    useContext,
    useSyncExternalStore,
    useEffect,
    ReactNode,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
    mounted: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function subscribe(callback: () => void) {
    window.addEventListener("storage", callback);
    window.addEventListener("mentorlagbe-theme-change", callback);

    return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener("mentorlagbe-theme-change", callback);
    };
}

function getSnapshot(): Theme {
    return localStorage.getItem("mentorlagbe-theme") === "dark"
        ? "dark"
        : "light";
}

function getServerSnapshot(): Theme {
    return "light";
}

function getMountedSnapshot() {
    return true;
}

function getServerMountedSnapshot() {
    return false;
}

function applyThemeToDom(theme: Theme) {
    const root = document.documentElement;
    const body = document.body;

    root.dataset.theme = theme;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;

    if (body) {
        if (theme === "dark") {
            body.style.backgroundColor = "#020617";
            body.style.color = "#f8fafc";
        } else {
            body.style.backgroundColor = "#ffffff";
            body.style.color = "#0f172a";
        }
    }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const theme = useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot
    );

    const mounted = useSyncExternalStore(
        subscribe,
        getMountedSnapshot,
        getServerMountedSnapshot
    );

    useEffect(() => {
        applyThemeToDom(theme);
    }, [theme]);

    const toggleTheme = () => {
        const newTheme: Theme = theme === "light" ? "dark" : "light";
        localStorage.setItem("mentorlagbe-theme", newTheme);
        applyThemeToDom(newTheme);
        window.dispatchEvent(new Event("mentorlagbe-theme-change"));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, mounted }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within ThemeProvider");
    }
    return context;
}