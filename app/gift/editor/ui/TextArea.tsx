
"use client";

import "./TextArea.css";

type Props = {
    label: string;
    placeholder?: string;
    value: string;
    rows?: number;
    maxLength?: number;
    onChange: (value: string) => void;
};

export default function TextArea({
    label,
    placeholder,
    value,
    rows = 6,
    maxLength,
    onChange,
}: Props) {
    return (
        <div className="textArea">
            <label>
                {label}
            </label>

            <textarea
                rows={rows}
                placeholder={placeholder}
                value={value}
                maxLength={maxLength}
                onChange={(e) => onChange(e.target.value)}
            />

            {maxLength !== undefined && (
                <small>
                    {value.length}/{maxLength}
                </small>
            )}
        </div>
    );
}
