import type { FormLabelPropsType } from "./Form.contract";

// export default function FormLabel(props: Readonly<IFormLabelProps>) {

export default function FormLabel({htmlFor='', className='', children}: FormLabelPropsType) {

  return (
    <label htmlFor={htmlFor} className={`w-full font-semibold text-lg ${className}`}>
      {children}
    </label>
  );
}