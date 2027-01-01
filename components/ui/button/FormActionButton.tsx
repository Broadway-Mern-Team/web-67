import type { ReactNode } from "react";
import { Button } from "./Button";

type FormActionButtonsProps = Readonly<{
  showCancel?: boolean, 
  resetLabel?: ReactNode, 
  submitLabel?: ReactNode,
  disabled?: boolean
}>
export const FormActionButtons = ({disabled=false, showCancel=true, resetLabel="Cancel", submitLabel="Submit"}: FormActionButtonsProps) => {
  return (<>
    <div className="w-full flex justify-between gap-3">
      {showCancel ? <Button disabled={disabled} type="reset">{resetLabel}</Button> : <></>}
      <Button disabled={disabled} type="submit">{submitLabel}</Button>
    </div>
  </>)
}