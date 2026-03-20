import React from 'react';

const SelectInput = ({ fieldConfig, value, onChange, onBlur, id, error }) => {
    return (
        <select
            id={id}
            name={fieldConfig.name}
            value={value || ''}
            onChange={(e) => onChange(fieldConfig.name, e.target.value)}
            onBlur={() => onBlur(fieldConfig.name)}
            aria-invalid={!!error}
            className={`form-input ${error ? 'input-error' : ''}`}
        >
            <option value="" disabled>Select an option</option>
            {fieldConfig.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                    {opt.label}
                </option>
            ))}
        </select>
    );
};

export default SelectInput;
