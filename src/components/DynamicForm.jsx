import React from "react";
import { Toaster, toast } from 'react-hot-toast';
import { useFormLogic } from "./useFormLogic";
import FieldRenderer from "./FieldRenderer";
import { RefreshCcw, Send } from "lucide-react";

const DynamicForm = ({ config, onSubmit, validationMode = 'onChange' }) => {
    const {
        values,
        errors,
        visibleFields,
        handleChange,
        handleBlur,
        validateForm,
        clearForm
    } = useFormLogic(config, validationMode)

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { isValid, errors: newErrors } = await validateForm();
        if (isValid) {
            toast.success("Form Submittted Successfully")
            if (onSubmit) {
                onSubmit(values);
            }
            clearForm();
        } else {
            const errorMessages = Object.entries(newErrors).map(([key, msg]) => {
                const fieldLabel = visibleFields.find(f => f.name === key)?.label || key;
                return `${fieldLabel}: ${msg}`
            });

            toast.error(
                <>
                    <strong>Validation Errors: </strong>
                    <ul style={{ margin: '0.5rem 0 0 0', paddingLeft: '1.2rem', textAlign: 'left' }}>
                        {errorMessages.map((msg, i) => <li key={i} style={{ fontSize: '0.875rem' }}>{msg}</li>)}
                    </ul>
                </>,
                { duration: 5000 }
            )

        }
    }

    return (
        <div className="dynamic-form-container">
            <Toaster position="top-right" />
            <form onSubmit={handleSubmit} noValidate>
                {visibleFields.map((field) => (
                    <FieldRenderer
                        key={field.name}
                        fieldConfig={field}
                        value={values[field.name]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors[field.name]}
                    />
                ))}

                <div className="form-actions">
                    <button
                        type="button"
                        onClick={clearForm}
                        className="btn btn-secondary"
                    >
                        <RefreshCcw size={16} />
                        Clear
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary"
                    >
                        <Send size={16} />
                    </button>
                </div>
            </form>
        </div>
    )
}


export default DynamicForm;