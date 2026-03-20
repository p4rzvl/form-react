import React from "react";

const CheckboxGroup = ({ fieldConfig, value = [], onChange, onBlur, id, error }) => {
    const handleChange = (e) => {
        const optionValue = e.target.value;
        const isChecked = e.target.checked;

        let newValue = [...(value || [])];
        if (isChecked) {
            newValue.push(optionValue);
        } else {
            newValue = newValue.filter((v) => v !== optionValue);
        }

        onChange(fieldConfig.name, newValue);
    };

    return (
        <div
            className="checkbox-group"
            role="group"
            aria-labelledby={`${id}-lable`}
            aria-invalid={!!error}
            onBlur={() => onBlur(fieldConfig.name)}
        >
            <span id={`${id}-label`} className="sr-only" style={{ display: 'none' }}>
                {fieldConfig.label}
            </span>
            <div className="checkbox-options-container">
                {fieldConfig.options?.map((opt) => (
                    <label key={opt.value} className="checkbox-label">
                        <input
                            type="checkbox"
                            name={fieldConfig.name}
                            value={opt.value}
                            checked={(value || []).includes(opt.value)}
                            onChange={handleChange}
                            className="checkbox-input"
                        />
                        <span className="chcekbox-text">{opt.label}</span>
                    </label>
                ))}

            </div>
        </div>
    )
}

export default CheckboxGroup;