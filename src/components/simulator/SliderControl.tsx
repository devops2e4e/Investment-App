import type { KeyboardEvent } from 'react';

interface SliderProps {
    label: string;
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    step: number;
    /** Larger step used for arrow-key navigation (defaults to 10× `step`). */
    keyboardStep?: number;
    unit?: string;
    suffix?: string;
}

export const SliderControl = ({
    label,
    value,
    onChange,
    min,
    max,
    step,
    keyboardStep,
    unit = '₦',
    suffix = '',
}: SliderProps) => {
    const keyStep = keyboardStep ?? Math.max(step * 10, step);

    const clamp = (next: number) => Math.min(max, Math.max(min, next));

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        let next: number | null = null;

        switch (e.key) {
            case 'ArrowLeft':
            case 'ArrowDown':
                next = value - keyStep;
                break;
            case 'ArrowRight':
            case 'ArrowUp':
                next = value + keyStep;
                break;
            case 'PageDown':
                next = value - keyStep * 5;
                break;
            case 'PageUp':
                next = value + keyStep * 5;
                break;
            case 'Home':
                next = min;
                break;
            case 'End':
                next = max;
                break;
            default:
                return;
        }

        e.preventDefault();
        onChange(clamp(next));
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">{label}</span>
                <span className="text-lg font-bold text-gray-900">{unit}{value.toLocaleString()}{suffix}</span>
            </div>

            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                onKeyDown={handleKeyDown}
                aria-label={label}
                className="w-full h-2 bg-gray-100 rounded-full appearance-none cursor-pointer accent-green-600 outline-none transition-[box-shadow] focus-visible:ring-4 focus-visible:ring-green-500/45 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            />

            <div className="flex justify-between text-xs text-gray-400 font-medium">
                <span>{unit}{min.toLocaleString()}{suffix}</span>
                <span>{unit}{max.toLocaleString()}{suffix}</span>
            </div>
        </div>
    );
};
