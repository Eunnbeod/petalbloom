
"use client";

import "./TextInput.css";

type Props = {
    label: string;
    placeholder?: string;
    value: string;
    onChange: (value: string) => void;
    type?: string;
    maxLength?: number;
};

export default function TextInput({
    label,
    placeholder,
    value,
    onChange,
    type = "text",
    maxLength,
}: Props) {
    return (
        <div className="textInput">
            <label>
                {label}
            </label>

            <input
                type={type}
                placeholder={placeholder}
                value={value}
                maxLength={maxLength}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
}
