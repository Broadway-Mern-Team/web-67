import type { ReactNode} from "react"
import type { Control, FieldValues, Path } from "react-hook-form";

export interface IFormLabelProps {
  htmlFor?: string;
  className?: string;
  children: ReactNode;
}

export type FormLabelPropsType = Readonly<{
  htmlFor?: string;
  className?: string;
  children: ReactNode;
}>;


export type TextInputComponentPropsType<T extends FieldValues> = Readonly<{
  htmlFor?: string;
  label: ReactNode;
  type?: string;
  name: Path<T>;
  placeholder?: string;
  labelClass?: string;
  inputClass?: string;
  control: Control<T>;
  errMsg?: string;
  // onChange: (e: BaseSyntheticEvent) => void;
}>;

export type InputPropsType<T extends FieldValues> = Readonly<{
  type?: string;
  name: Path<T>;
  placeholder?: string;
  inputClass?: string;
  control: Control<T>;
  // onChange: (e: BaseSyntheticEvent) => void,
  errMsg?: string;
  multiple?: boolean
}>;

export type SingleOptionType = {
  label: string, value: string
}

export type SelectPropsType<T extends FieldValues> = Readonly<{
  name: Path<T>,
  inputClass?: string, 
  control: Control<T>, 
  errMsg?: string, 
  options: Array<SingleOptionType>
}>


export type SelectOptionComponentPropsType<T extends FieldValues> = Readonly<{
  htmlFor?: string;
  label: ReactNode;

  name: Path<T>;
  labelClass?: string;
  inputClass?: string;
  control: Control<T>;
  errMsg?: string;
  options: Array<SingleOptionType>
}>;
