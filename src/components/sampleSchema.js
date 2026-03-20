import { LucideArrowBigLeft } from 'lucide-react'
import { z } from 'zod'


export const getFormSchema = (validationEngine) => {
    return {
        initialValues: {
            firstName: '',
            email: '',
            gender: '',
            beardLength: '',
            pregnancyStatus: '',
            skills: [],
            subscribe: false
        },

        fields: [
            {
                name: 'firstName',
                label: 'First Name',
                type: 'text',
                placeholder: "Enter Your First Name",
                required: true,
                allowNumbers: false,
                validation: validationEngine === 'zod' ? {
                    zod: z.string().nonempty('First Name is required')
                        .min(3, "Minimum 3 characters required")
                } : {
                    required: 'First name is strictly required',
                    custom: async (val) => val && val.length < 3 ? "Minimum 3 characters required" : null
                }
            },

            {
                name: 'email',
                label: "Email address",
                type: 'email',
                required: true,
                placeholder: "you@example.com",
                validation: validationEngine === 'zod' ? {
                    zod: z.string().nonempty('Email is required').email('Please enter a valid email format')
                } : {
                    required: "Email is Required",
                    pattern: {
                        value: `^\\S+@\\S+\\S.+$`,
                        message: 'Please enter a valid email format'
                    }
                }
            },

            {
                name: 'cardNumber',
                label: 'Credit Card Number',
                type: 'number',
                placeholder: 'XXXXXXXXXXXXXXXX',
                maxLength: 16,
                validation: validationEngine === 'zod' ? {
                    zod: z.string().regex(/^\d{16}$/, 'Must be 16 digits').optional().or(z.literal(''))
                } : {
                    pattern: {
                        value: '^\\d{16}$',
                        message: 'Must be 16 digits'
                    }
                }
            },
            {
                name: 'gender',
                label: 'Gender',
                type: 'radio',
                required: true,
                options: [
                    { label: 'Male', value: 'Male' },
                    { label: 'Female', value: 'Female' },
                    { label: 'Other', value: 'Other' }
                ],
                validation: validationEngine === 'zod' ? {
                    zod: z.string().nonempty('Please select a gender')
                } : {
                    required: 'Please select a gender'
                }
            },
            {
                name: 'beardLength',
                label: 'Beard Length (in cm)',
                type: 'number',
                conditions: [
                    { field: 'gender', value: 'Male' }
                ],
                validation: validationEngine === 'zod' ? {
                    zod: z.coerce.number({ invalid_type_error: 'Please enter your beard length since you are male' }).min(0, 'Cannot be negative')
                } : {
                    required: 'Please enter your beard length since you are male',
                    custom: async (val) => Number(val) < 0 ? 'Cannot be negative' : null
                }
            },
            {
                name: 'pregnancyStatus',
                label: 'Pregnancy Status',
                type: 'select',
                options: [
                    { label: 'Not Pregnant', value: 'Not Pregnant' },
                    { label: '1st Trimester', value: '1st Trimester' },
                    { label: '2nd Trimester', value: '2nd Trimester' },
                    { label: '3rd Trimester', value: '3rd Trimester' }
                ],
                conditions: [
                    { field: 'gender', value: 'Female' }
                ],
                validation: validationEngine === 'zod' ? {
                    zod: z.string().nonempty('This field is required for females')
                } : {
                    required: 'This field is required for females'
                }
            },
            {
                name: 'skills',
                label: 'Your Skills',
                type: 'tags',
                placeholder: 'Press Enter to add tags',
                validation: validationEngine === 'zod' ? {
                    zod: z.array(z.any()).min(2, 'Please add at least 2 skills').refine(
                        items => items.some(i => i.id === 'React' || i.text === 'React'),
                        { message: 'You must include "React" as a skill' }
                    )
                } : {
                    required: 'At least one skill is required',
                    minTags: 2,
                    minTagsMessage: 'Please add at least 2 skills',
                    compulsoryTags: ['React'],
                    compulsoryTagsMessage: 'You must include "React" as a skill'
                }
            },
            {
                name: 'subscribe',
                label: 'Subscription Options',
                type: 'checkbox',
                options: [
                    { label: 'Weekly Newsletter', value: 'Weekly' },
                    { label: 'Monthly Updates', value: 'Monthly' }
                ],
                validation: validationEngine === 'zod' ? {
                    zod: z.array(z.string()).refine(
                        val => !(val.includes('Monthly') && val.includes('Weekly')),
                        { message: 'You cannot subscribe to both Weekly and Monthly' }
                    ).optional()
                } : {
                    custom: async (val) => {
                        if (val && val.includes('Monthly') && val.includes('Weekly')) {
                            return 'You cannot subscribe to both Weekly and Monthly';
                        }
                        return null;
                    }
                }
            }
        ]
    }
}