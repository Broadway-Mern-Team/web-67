"use client";

import Link from "next/link";
import AuthPanel from "@/components/auth/AuthPanel";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {zodResolver} from "@hookform/resolvers/zod"
import { TextInputComponent } from "../ui/form/InputCompontnet";
import { FormActionButtons } from "../ui/button/FormActionButton";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/lib/config/Store";
import { getLoggedInUser, UserDetail, userLogin } from "@/lib/reducer/AuthReducer";
import { useRouter } from "next/navigation";
import { toast } from "sonner";


export const LoginDataSchema = z.object({
  username: z.email().nonempty().nonoptional(),
  password: z.string().nonempty().nonoptional(),
});

export type LoginCredentials = z.infer<typeof LoginDataSchema>

export default function LoginForm() {
  const {control, handleSubmit, formState: {errors}} = useForm<LoginCredentials>({
    defaultValues: {
      username: "", 
      password: ""
    },
    resolver: zodResolver(LoginDataSchema)
  })
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()

  const submitEvent = async (data: LoginCredentials) => {
    try {
      await dispatch(userLogin(data))
      const {payload: userDetail} = await dispatch(getLoggedInUser()) as {payload: UserDetail}
      toast.success("Login Success", {
        description: `Welcome to ${userDetail.role} Panel, ${userDetail.name}!`
      })
      router.push(`/${userDetail.role}`)
    } catch(exception) {
      console.log(exception)
    }
  };

  return (
    <AuthPanel
      kicker="Welcome back"
      title="Sign in to continue shopping."
      description="Pick up your cart, saved items, and orders from the same place you left them."
      points={[
        "Track orders across Nepal",
        "Keep a wishlist for later",
        "Checkout faster on your next visit",
      ]}
    >
      <form className="flex flex-col gap-5" onSubmit={handleSubmit(submitEvent)} noValidate>
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold text-primary">Login</h2>
          <p className="text-sm text-primary/70">
            New here?{" "}
            <Link href="/register" className="font-semibold text-tertary">
              Create an account
            </Link>
          </p>
        </div>

        <TextInputComponent name="username" control={control} type={"email"} errMsg={errors?.username?.message} label="Username: " />
        <TextInputComponent name="password" control={control} type={"password"} errMsg={errors?.password?.message} label="Password: " />

        <FormActionButtons />
      </form>
    </AuthPanel>
  );
}
