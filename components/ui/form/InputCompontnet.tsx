import type { FieldValues } from "react-hook-form";
import type { SelectOptionComponentPropsType, TextInputComponentPropsType } from "./Form.contract";
import { FileInput, Input, SelectOption } from "./Input";
import FormLabel from "./Label"

export const TextInputComponent = <T extends FieldValues>({errMsg="", htmlFor='', label, type='text', name, placeholder='Enter your value...', labelClass='', inputClass='', control}: TextInputComponentPropsType<T>) => {
  return (
    <div className="w-full flex flex-col ">
      <FormLabel htmlFor={htmlFor} className={labelClass}>
        {label}
      </FormLabel>

      <div className="w-full flex flex-col">
        <Input
          name={name}
          type={type}
          placeholder={placeholder}
          inputClass={inputClass}
          control={control}
          errMsg={errMsg}
        />
      </div>
    </div>
  );
}

export const SelectOptionComponent = <T extends FieldValues>({errMsg="", htmlFor='', label, name,options, labelClass='', inputClass='', control}: SelectOptionComponentPropsType<T>) => {
  return (
    <div className="w-full flex flex-col">
      <FormLabel htmlFor={htmlFor} className={labelClass}>
        {label}
      </FormLabel>

      <div className="w-full flex flex-col">
        {/* <div className="w-full rounded-full bg-neutral px-5 py-3 text-sm text-primary outline-none ring-1 ring-primary/10 placeholder:text-primary/40 focus:ring-secondary"> */}
          <SelectOption
            name={name}
            inputClass={inputClass}
            control={control}
            errMsg={errMsg}
            options={options}
          />
        {/* </div> */}
      </div>
    </div>
  );
}



export const FileUploadComponent = <T extends FieldValues>({errMsg="", htmlFor='', label, name, labelClass='', control}: TextInputComponentPropsType<T>) => {
  return (
    <div className="w-full flex flex-col ">
      <FormLabel htmlFor={htmlFor} className={labelClass}>
        {label}
      </FormLabel>

      <div className="w-full flex flex-col">
        <FileInput name={name} control={control} multiple={false} errMsg={errMsg} />
      </div>
    </div>
  );
}