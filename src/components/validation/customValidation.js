export const validateCustom = async (value, validationRule, formValues) => {
    if (!validationRule) return null;

    if (validationRule.required) {
        if (
            value === undefined ||
            value === null ||
            value === "" ||
            (Array.isArray(value) && value.length === 0)
        ) {
            return typeof validationRule.required === 'string' ? validationRule.required : "This Field is required";
        }
    }

    if (validationRule.minTags && Array.isArray(value)) {
        if (value.length < validationRule.minTags) {
            return validationRule.minTagsMessage || `At least ${validationRule.minTags} tags required`;
        }
    }

    if (validationRule.compulsoryTags && Array.isArray(value)) {
        for (const t of validationRule.compulsoryTags) {
            if (!value.find(valTag => valTag.id === t || valTag.text === t)) {
                return validationRule.compulsoryTagsMessage || `Missing required tag: ${t}`;
            }
        }
    }

    if (validationRule.pattern) {
        const rx = new RegExp(validationRule.pattern.value);
        if (value && !rx.test(value)) {
            return validationRule.pattern.message || "Invalid Format";
        }
    }

    if (validationRule.custom) {
        const errorMsg = await validationRule.custom(value, formValues);
        if (errorMsg) return errorMsg;
    }
    return null
};