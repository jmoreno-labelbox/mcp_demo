import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useAppStore } from '../store/app-store';
import { X } from 'lucide-react';
export function ThemeSelector({ onClose }) {
    const theme = useAppStore((state) => state.theme);
    const setTheme = useAppStore((state) => state.setTheme);
    const presets = [
        { id: 'default', name: 'Default', class: '' },
        { id: 'neon', name: 'Neon', class: 'theme-neon' },
        { id: 'terminal', name: 'Terminal', class: 'theme-terminal' },
        { id: 'minimal', name: 'Minimal', class: 'theme-minimal' },
        { id: 'glass', name: 'Glass', class: 'theme-glass' },
    ];
    const fonts = [
        { id: 'Inter', name: 'Inter' },
        { id: 'system-ui', name: 'System' },
        { id: 'monospace', name: 'Monospace' },
    ];
    return (_jsx("div", { className: "border-t border-border bg-card/95 backdrop-blur-sm p-4", children: _jsxs("div", { className: "max-w-4xl mx-auto", children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsx("h3", { className: "font-semibold", children: "Theme Settings" }), _jsx("button", { onClick: onClose, className: "p-1 hover:bg-muted rounded transition-colors", children: _jsx(X, { className: "w-4 h-4" }) })] }), _jsxs("div", { className: "grid grid-cols-4 gap-6", children: [_jsxs("div", { children: [_jsx("label", { className: "text-xs font-medium text-muted-foreground mb-2 block", children: "Mode" }), _jsx("div", { className: "flex gap-2", children: ['light', 'dark'].map((mode) => (_jsx("button", { onClick: () => setTheme({ mode }), className: `px-3 py-1.5 text-sm rounded transition-colors ${theme.mode === mode
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-muted hover:bg-muted/80'}`, children: mode.charAt(0).toUpperCase() + mode.slice(1) }, mode))) })] }), _jsxs("div", { children: [_jsx("label", { className: "text-xs font-medium text-muted-foreground mb-2 block", children: "Preset" }), _jsx("select", { value: theme.preset, onChange: (e) => {
                                        setTheme({ preset: e.target.value });
                                        // Apply theme class to document
                                        document.documentElement.className = '';
                                        const preset = presets.find(p => p.id === e.target.value);
                                        if (preset?.class) {
                                            document.documentElement.classList.add(preset.class);
                                        }
                                        if (theme.mode === 'dark' && !preset?.class) {
                                            document.documentElement.classList.add('dark');
                                        }
                                    }, className: "w-full px-3 py-1.5 text-sm bg-muted border border-border rounded", children: presets.map((preset) => (_jsx("option", { value: preset.id, children: preset.name }, preset.id))) })] }), _jsxs("div", { children: [_jsx("label", { className: "text-xs font-medium text-muted-foreground mb-2 block", children: "Font" }), _jsx("select", { value: theme.fontFamily, onChange: (e) => {
                                        setTheme({ fontFamily: e.target.value });
                                        document.documentElement.style.fontFamily = e.target.value;
                                    }, className: "w-full px-3 py-1.5 text-sm bg-muted border border-border rounded", children: fonts.map((font) => (_jsx("option", { value: font.id, children: font.name }, font.id))) })] }), _jsxs("div", { children: [_jsxs("label", { className: "text-xs font-medium text-muted-foreground mb-2 block", children: ["Size: ", (theme.fontSize * 100).toFixed(0), "%"] }), _jsx("input", { type: "range", min: "80", max: "120", value: theme.fontSize * 100, onChange: (e) => {
                                        const size = parseFloat(e.target.value) / 100;
                                        setTheme({ fontSize: size });
                                        document.documentElement.style.fontSize = `${size * 16}px`;
                                    }, className: "w-full" })] })] })] }) }));
}
