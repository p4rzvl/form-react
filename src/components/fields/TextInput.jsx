import React from 'react';

const TextInput = ({ fieldConfig, value, onChange, onBlur, id, error }) => {
    const isNumeric = fieldConfig.type === 'number';
    const blockNumbers = fieldConfig.allowNumbers === false;

    const handleKeyDown = (e) => {
        const allowedKeys = [
            'Backspace', 'Delete', 'Tab', 'Escape', 'Enter',
            'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
            'Home', 'End'
        ];
        if (e.ctrlKey || e.metaKey) return;
        if (allowedKeys.includes(e.key)) return;

        if (isNumeric && !/^\d$/.test(e.key)) {
            e.preventDefault();
        }
        if (blockNumbers && /^\d$/.test(e.key)) {
            e.preventDefault();
        }
    };

    const handleChange = (e) => {
        let newValue = e.target.value;
        if (isNumeric) {
            newValue = newValue.replace(/\D/g, '');
        }
        if (blockNumbers) {
            newValue = newValue.replace(/\d/g, '');
        }
        if (fieldConfig.maxLength) {
            newValue = newValue.slice(0, fieldConfig.maxLength);
        }
        onChange(fieldConfig.name, newValue);
    };

    return (
        <input
            id={id}
            type={fieldConfig.type === 'email' ? 'email' : fieldConfig.type === 'password' ? 'password' : 'text'}
            name={fieldConfig.name}
            value={value || ''}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onBlur={() => onBlur(fieldConfig.name)}
            placeholder={fieldConfig.placeholder || ''}
            maxLength={fieldConfig.maxLength || undefined}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            className={`form-input ${error ? 'input-error' : ''}`}
            {...(isNumeric && { inputMode: 'numeric', pattern: '[0-9]*' })}
        />
    );
};

export default TextInput;

