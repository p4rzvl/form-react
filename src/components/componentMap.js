import TextInput from "./fields/TextInput";
import SelectInput from "./fields/SelectInput";
import RadioGroup from "./fields/RadioGroup";
import CheckboxGroup from "./fields/CheckboxGroup";
import TagInput from "./fields/TagInput";

const componentMap = {
    text: TextInput,
    email: TextInput,
    password: TextInput,
    number: TextInput,
    select: SelectInput,
    radio: RadioGroup,
    checkbox: CheckboxGroup,
    tags: TagInput
};

export default componentMap;