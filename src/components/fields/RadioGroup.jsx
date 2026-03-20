import React from 'react';

const RadioGroup = ({ fieldConfig, value, onChange, onBlur, id, error }) => {
    return (
        <div
            className="radio-group"
            role="group"
            aria-labelledby={`${id}-label`}
            aria-invalid={!!error}
            onBlur={() => onBlur(fieldConfig.name)}
        >
            <span id={`${id}-label`} className="sr-only" style={{ display: 'none' }}>{fieldConfig.label}</span>
            <div className="radio-options-container">
                {fieldConfig.options?.map((opt) => (
                    <label key={opt.value} className="radio-label">
                        <input
                            type="radio"
                            name={fieldConfig.name}
                            value={opt.value}
                            checked={value === opt.value}
                            onChange={(e) => onChange(fieldConfig.name, e.target.value)}
                            className="radio-input"
                        />
                        <span className="radio-text">{opt.label}</span>
                    </label>
                ))}
            </div>
        </div>
    );
};

export default RadioGroup;
