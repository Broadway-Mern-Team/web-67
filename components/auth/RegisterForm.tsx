"use client";

import Link from "next/link";
import AuthPanel from "@/components/auth/AuthPanel";
import * as z from "zod"
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SelectOptionComponent, TextInputComponent } from "../ui/form/InputCompontnet";
import { FormActionButtons } from "../ui/button/FormActionButton";
import { useDispatch } from "react-redux";
import { registerUser } from "@/lib/reducer/AuthReducer";
import { AppDispatch } from "@/lib/config/Store";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const StrongPasswordSchema = z.string()
  .min(8, "Password must have atleast 8 character")
  .max(32, "Password must be less than 32 characters")
  .regex(/[a-z]/, "Must include at least one small letter")
  .regex(/[A-Z]/, "Must include at least one capital letter")
  .regex(/[\d]/, "Must include at least one number")
  .regex(/[^a-zA-Z\d]/, "Password must include one special character")
  .nonempty()
  .nonoptional();

export const RegisterDataSchema = z.object({
  fullName: z.string().min(2, "Name must have at least 2 character").max(50, "Full Name must not have more than 50 characters"),
  email: z.email().nonempty().nonoptional(),

  // password: z.string().nonempty().nonoptional(),
  password: StrongPasswordSchema,
  confirmPassword: z.string().nonempty().nonoptional(),
  
  role: z.enum(["seller",'customer']).nonoptional(),
  phone: z.string().min(10).max(15),
}).refine((val) => val.password === val.confirmPassword, {
  message: "Password and confirm password must match",
  path: ['confirmPassword']
} )

export type RegisterValues = z.infer<typeof RegisterDataSchema>

const emptyValues: RegisterValues = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  role: "customer",
};


export default function RegisterForm() {
  const {control, handleSubmit, formState: {errors}} = useForm<RegisterValues>({
    defaultValues: emptyValues,
    resolver: zodResolver(RegisterDataSchema)
  })
  const router = useRouter()
  const dispatch: AppDispatch = useDispatch()

  const submitEvent = async (data: RegisterValues) => {
    try {
      await dispatch(registerUser(data))
      toast.success("Your account registered successfully")
      router.push("/login")
    } catch{
      toast.error("Sorry! There was problem while creating your account.")
    }
  };

  return (
    <AuthPanel
      kicker="Join the store"
      title="Create an account for faster checkout."
      description="Save your details once, then come back for furniture, groceries, and everyday finds."
      points={[
        "One profile for orders and wishlists",
        "Shipping updates for the whole of Nepal",
        "Member pricing when sales go live",
      ]}
    >
      <form className="flex flex-col gap-5" onSubmit={handleSubmit(submitEvent)} noValidate>
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold text-primary">Register</h2>
          <p className="text-sm text-primary/70">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-tertary">
              Login
            </Link>
          </p>
        </div>

        <TextInputComponent type="text" name="fullName" control={control} label={"Your Name:"} errMsg={errors?.fullName?.message} />
        <TextInputComponent type="email" name="email" control={control} label={"Email:"} errMsg={errors?.email?.message} />
        <TextInputComponent type="password" name="password" control={control} label={"Password:"} errMsg={errors?.password?.message} />
        <TextInputComponent type="password" name="confirmPassword" control={control} label={"Confirm Password:"} errMsg={errors?.confirmPassword?.message} />
        <TextInputComponent type="tel" name="phone" control={control} label={"Phone:"} errMsg={errors?.phone?.message} />
        <SelectOptionComponent name="role" control={control} label={"User Type:"} errMsg={errors?.role?.message} options={[
          {label: "Buyer", value: "customer"},
          {label: "Seller", value: "seller"}
        ]} />
        
        

        <FormActionButtons resetLabel={"Cancel"} submitLabel={"Register"} />
      </form>
    </AuthPanel>
  );
}
