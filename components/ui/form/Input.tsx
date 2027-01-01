'use client';
import { Controller, useController, type FieldValues } from "react-hook-form";
import { ErrorMessage } from "./ErroMessage";
import type { InputPropsType, SelectPropsType, SingleOptionType } from "./Form.contract";
import { BaseSyntheticEvent } from "react";

export const Input = <T extends FieldValues>({type = 'text', name, placeholder="Enter Your Value...", inputClass= '',control, errMsg=''}: InputPropsType<T>) => {
  const {field} =useController({
    name: name, 
    control: control
  })
  return (
    <>
      <input
        type={type}
        placeholder={placeholder}
        {...field}
        className="w-full rounded-full bg-neutral px-5 py-3 text-sm text-primary outline-none ring-1 ring-primary/10 placeholder:text-primary/40 focus:ring-secondary"      />
      <ErrorMessage msg={errMsg} />
    </>
  );
}


export const InputController = <T extends FieldValues>({type = 'text', name, placeholder="Enter Your Value...", inputClass= '',control, errMsg=''}: InputPropsType<T>) => {
  return (
    <>
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          return (
            <>
              <input
                type={type}
                placeholder={placeholder}
                {...field}
                className={`w-full p-2 border border-gray-300 rounded-md ${inputClass} ${errMsg ? "border-red-300 placeholder:text-red-800/60 focus-visible:outline-red-800 text-red-800" : "border-gray-300"}`}
              />
              <ErrorMessage msg={errMsg} />
            </>
          );
        }}
      />
    </>
  );
}


export const SelectOption = <T extends FieldValues>({name, control, errMsg='', options}: SelectPropsType<T>) => {
  const {field} = useController({
    name: name, 
    control: control
  })

  return (
    <>
      <select
        {...field}
        className={`w-full rounded-full bg-neutral px-5 py-3 text-sm text-primary outline-none ring-1 ring-primary/10 placeholder:text-primary/40 focus:ring-secondary`}
        // className="appearance-none w-full pl-3 py-2 pr-9"
      >
        <option value="">-- Select Any One --</option>
        {options &&
          options.map((option: SingleOptionType, i: number) => {
            return (
              <option key={i} value={option.value}>
                {option.label}
              </option>
            );
          })}
      </select>
      <ErrorMessage msg={errMsg} />
    </>
  );
}


export const FileInput = <T extends FieldValues>({name, control, errMsg='', multiple=false}: InputPropsType<T>) => {
  const {field} =useController({
    name: name, 
    control: control
  })
  return (
    <>
      <input
        type="file"
        multiple={multiple}
        onChange={(e: BaseSyntheticEvent) => {
          const files = Object.values(e.target.files) as File[]
          if(multiple) {
            field.onChange(files)
          } else {
            field.onChange(files[0])
          }
        }}
        className="w-full rounded-full bg-neutral px-5 py-3 text-sm text-primary outline-none ring-1 ring-primary/10 placeholder:text-primary/40 focus:ring-secondary"      />
      <ErrorMessage msg={errMsg} />
    </>
  );
}