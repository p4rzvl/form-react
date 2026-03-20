import { useState, useMemo, useCallback } from "react";
import { validateCustom } from "./validation/customValidation";
import { validateZod } from "./validation/zodValidation";

export const useFormLogic = (config, validationMode = 'onChange') => {
    const [values, setValues] = useState(config.initialValues || {});
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const evaluateCondition = useCallback((condition, currentValues) => {
        const fieldValue = currentValues[condition.field];
        const op = condition.operator || '==';

        if (op === '==') return fieldValue === condition.value;
        if (op === '!=') return fieldValue !== condition.value;
        if (op === 'in') return Array.isArray(condition.value) && condition.value.invludes(fieldValue);

        return fieldValue === condition.value;

    }, []);

    const visibleFields = useMemo(() => {
        return (config.fields || []).filter((field) => {
            if (!field.conditions || field.conditions.length === 0) return true;
            return field.conditions.every(condition => evaluateCondition(condition, values));
        });
    }, [config.fields, values, evaluateCondition]);

    const validateField = async (name, value, fieldsToValidate = visibleFields) => {
        const fieldConfig = fieldsToValidate.find(f => f.name === name);
        if (!fieldConfig || !fieldConfig.validation) return null;

        if (fieldConfig.validation.zod) {
            return validateZod(value, fieldConfig.validation);
        }
        return await validateCustom(value, fieldConfig.validation, values)
    };

    const handleChange = async (name, value) => {
        const newValues = { ...values, [name]: value };
        setValues(newValues);


        if (validationMode === "onChange") {
            const errorMsg = await validateField(name, value, visibleFields);
            setErrors(prev => ({ ...prev, [name]: errorMsg || undefined }))
        } else if (errors[name] && validationMode !== "onSubmit") {
            const errorMsg = await validateField(name, value, visibleFields)
            if (!errorMsg) {
                setErrors(prev => ({ ...prev, [name]: undefined }));
            }
        }
    }

    const handleBlur = async (name) => {
        setTouched(prev => ({ ...prev, [name]: true }));
        if (validationMode === 'onBlur' || validationMode === "onChange") {
            const errorMsg = await validateField(name, values[name], visibleFields)
            setErrors(prev => ({ ...prev, [name]: errorMsg || undefined }))
        }
    }

    const validateForm = async () => {
        const newErrors = {}
        let isValid = true;

        //optimize this
        for (const field of visibleFields) {
            const errorMsg = await validateField(field.name, values[field.name], visibleFields);
            if (errorMsg) {
                newErrors[field.name] = errorMsg
                isValid = false
            }
        }
        setErrors(newErrors);

        const newTouched = { ...touched };
        visibleFields.forEach(f => newTouched[f.name] = true);
        setTouched(newTouched);
        return { isValid, errors: newErrors };
    };

    const clearForm = () => {
        setValues(config.initialValues || {});
        setErrors({});
        setTouched({});
    };

    return {
        values,
        errors,
        touched,
        visibleFields,
        handleChange,
        handleBlur,
        validateForm,
        clearForm
    };
};