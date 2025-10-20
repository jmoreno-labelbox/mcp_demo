import { useAppStore } from '../store/app-store';
import { X } from 'lucide-react';

interface ThemeSelectorProps {
  onClose: () => void;
}

export function ThemeSelector({ onClose }: ThemeSelectorProps) {
  const theme = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);

  const presets = [
    { id: 'labelbox', name: 'Labelbox', class: 'theme-labelbox' },
    { id: 'default', name: 'Default', class: '' },
    { id: 'neon', name: 'Neon', class: 'theme-neon' },
    { id: 'terminal', name: 'Terminal', class: 'theme-terminal' },
    { id: 'minimal', name: 'Minimal', class: 'theme-minimal' },
    { id: 'glass', name: 'Glass', class: 'theme-glass' },
  ];

  const fonts = [
    { id: 'IBM Plex Sans', name: 'IBM Plex Sans' },
    { id: 'system-ui', name: 'System' },
    { id: 'IBM Plex Mono', name: 'IBM Plex Mono' },
  ];

  return (
    <div className="border-t border-border bg-card/95 backdrop-blur-sm p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Theme Settings</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {/* Theme Mode */}
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-2 block">
              Mode
            </label>
            <div className="flex gap-2">
              {(['light', 'dark'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setTheme({ mode })}
                  className={`px-3 py-1.5 text-sm rounded transition-colors ${
                    theme.mode === mode
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Preset */}
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-2 block">
              Preset
            </label>
            <select
              value={theme.preset}
              onChange={(e) => {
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
              }}
              className="w-full px-3 py-1.5 text-sm bg-muted border border-border rounded"
            >
              {presets.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.name}
                </option>
              ))}
            </select>
          </div>

          {/* Font */}
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-2 block">
              Font
            </label>
            <select
              value={theme.fontFamily}
              onChange={(e) => {
                setTheme({ fontFamily: e.target.value });
                document.documentElement.style.fontFamily = e.target.value;
              }}
              className="w-full px-3 py-1.5 text-sm bg-muted border border-border rounded"
            >
              {fonts.map((font) => (
                <option key={font.id} value={font.id}>
                  {font.name}
                </option>
              ))}
            </select>
          </div>

          {/* Font Size */}
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-2 block">
              Size: {(theme.fontSize * 100).toFixed(0)}%
            </label>
            <input
              type="range"
              min="80"
              max="120"
              value={theme.fontSize * 100}
              onChange={(e) => {
                const size = parseFloat(e.target.value) / 100;
                setTheme({ fontSize: size });
                document.documentElement.style.fontSize = `${size * 16}px`;
              }}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

