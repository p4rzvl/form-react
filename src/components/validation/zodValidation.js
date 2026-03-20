import { z } from 'zod';

export const validateZod = (value, validationRule) => {
    if (!validationRule || !validationRule.zod) return null;

    try {
        validationRule.zod.parse(value);
    } catch (e) {
        if (e instanceof z.ZodError) {
            return e.errors[0]?.message || "Validation Field";
        }
    }
    return null;
}
