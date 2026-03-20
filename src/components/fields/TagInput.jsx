import React from 'react';
import { WithContext as ReactTags } from 'react-tag-input';

const KeyCodes = {
    comma: 188,
    enter: 13,
};

const delimiters = [KeyCodes.comma, KeyCodes.enter];

const TagInput = ({ fieldConfig, value = [], onChange, onBlur, id, error }) => {
    const tags = Array.isArray(value) ? value.map((tag, i) => {
        if (typeof tag === 'string') return { id: tag, text: tag };
        return tag;
    }) : [];

    const handleDelete = (i) => {
        const newTags = tags.filter((tag, index) => index !== i);
        onChange(fieldConfig.name, newTags);
    };

    const handleAddition = (tag) => {
        if (fieldConfig.maxTags && tags.length >= fieldConfig.maxTags) {
            return;
        }
        const newTags = [...tags, tag];
        onChange(fieldConfig.name, newTags);
    };

    const handleDrag = (tag, currPos, newPos) => {
        const newTags = tags.slice();
        newTags.splice(currPos, 1);
        newTags.splice(newPos, 0, tag);
        onChange(fieldConfig.name, newTags);
    };

    return (
        <div
            className={`tag-wrapper ${error ? 'tag-error' : ''}`}
            onBlur={() => onBlur(fieldConfig.name)}
        >
            <ReactTags
                tags={tags}
                delimiters={delimiters}
                handleDelete={handleDelete}
                handleAddition={handleAddition}
                handleDrag={handleDrag}
                inputFieldPosition="bottom"
                autocomplete
                placeholder={fieldConfig.placeholder || 'Add a tag'}
                classNames={{
                    tags: 'react-tags-container',
                    tagInput: 'react-tags-input',
                    tagInputField: 'react-tags-input-field',
                    selected: 'react-tags-selected',
                    tag: 'react-tags-tag',
                    remove: 'react-tags-remove',
                }}
            />
        </div>
    );
};

export default TagInput;
