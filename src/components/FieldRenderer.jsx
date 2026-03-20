import React from "react";
import componentMap from './componentMap'

const FieldRenderer = ({fieldConfig, value, onChange, onBlur, error}) => {
    const Component = componentMap[fieldConfig.type] || componentMap['text']
    if (!Component) {
        return <div className="field-error"> Unknown field type: {fieldConfig.type}</div>;

    }
    return (
        <div className="form-field-wrapper">
            <label htmlFor={fieldConfig.name} className="form-label">
                {fieldConfig.label}
                {fieldConfig.required && <span className="form-required">*</span>} 
            </label>

            <Component
            fieldConfig={fieldConfig}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            error={error}
            id={fieldConfig.name}
            />
            {
                error && (
                    <span className="field-error" role="alert">
                        {error}
                    </span>
                )}
        </div>
    );
};

export default FieldRenderer;