"use client";

import { SignupSchema, verifySchema } from "@/@schema";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useSignUp } from "@clerk/nextjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

export default function Signup() {
  const [toggle, setToggle] = useState(false);

  const [verifying, setVerifying] = useState(false);
  const router = useRouter();
  const { isLoaded, signUp, setActive } = useSignUp();


  const handleToggle = () => {
    setToggle((prev) => !prev);
  };

  const verifyForm = useForm<z.infer<typeof verifySchema>>({
    resolver: zodResolver(verifySchema),
    defaultValues: {
      pin: "",
    },
  });

  const form = useForm<z.infer<typeof SignupSchema>>({
    resolver: zodResolver(SignupSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const handleSubmit = async (values: z.infer<typeof SignupSchema>) => {
    if (!isLoaded) return;

    try {
      await signUp.create({
        emailAddress: values.email,
        username: values.username,
        password: values.password,
      });

      await signUp.prepareEmailAddressVerification({
        strategy: "email_code",
      });

      setVerifying(true);
    } catch (error : any) {
      toast.error(error.errors[0].message)
    }
  };

  const handleVerify = async (values: z.infer<typeof verifySchema>) => {
    if (!isLoaded) return;

    try {
      const signupAttempt = await signUp.attemptEmailAddressVerification({
        code: values.pin,
      });

      if (signupAttempt.status === "complete") {
        await setActive({ session: signupAttempt.createdSessionId });
        router.push("/dashboard");
      } else {
        console.error(JSON.stringify(signupAttempt, null, 2));
      }
    } catch (error) {
      console.error(JSON.stringify(error, null, 2));
    }
  };


  if (verifying) {
    return (
      <div className="w-full h-[97vh] flex items-center justify-center">
        <Form {...verifyForm}>
          <form
            onSubmit={verifyForm.handleSubmit(handleVerify)}
            className="max-w-xl space-y-6"
          >
            <FormField
              control={verifyForm.control}
              name="pin"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xl font-semibold flex items-center justify-center">
                    Enter your OTP
                  </FormLabel>
                  <FormControl>
                    <InputOTP maxLength={6} {...field}>
                      <InputOTPGroup>
                        <InputOTPSlot className="w-14 h-14" index={0} />
                        <InputOTPSlot className="w-14 h-14" index={1} />
                        <InputOTPSlot className="w-14 h-14" index={2} />
                        <InputOTPSlot className="w-14 h-14" index={3} />
                        <InputOTPSlot className="w-14 h-14" index={4} />
                        <InputOTPSlot className="w-14 h-14" index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full cursor-pointer">
              {verifyForm.formState.isSubmitting ? (
                <Loader className="animate-spin size-5" />
              ) : (
                "Submit"
              )}
            </Button>
          </form>
        </Form>
      </div>
    );
  }

  return (
    <div className="w-full flex items-center justify-center min-h-[calc(100vh-8rem)] px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg"
      >
        <Card className="w-full shadow-lg">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">Sign up</CardTitle>
            <CardDescription>
              Enter your Credentials to Create your account
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleSubmit)}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <FormField
                    name="username"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="text"
                            placeholder="'Jhon doe'"
                            required
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                <div className="space-y-2">
                  <FormField
                    name="email"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="email"
                            placeholder="etc.'jhon@example.com'"
                            required
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                <div className="space-y-2">
                  <FormField
                    name="password"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem className="relative">
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type={toggle ? "text" : "password"}
                            placeholder="********"
                            required
                          />
                        </FormControl>
                        <div className="absolute right-2 top-8">
                          {toggle ? (
                            <Eye
                              className="size-4 cursor-pointer text-gray-400"
                              onClick={handleToggle}
                            />
                          ) : (
                            <EyeOff
                              className="size-4 cursor-pointer text-gray-400"
                              onClick={handleToggle}
                            />
                          )}
                        </div>
                      </FormItem>
                    )}
                  />
                </div>

                <div id="clerk-captcha"></div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? (
                    <Loader className="animate-spin size-5" />
                  ) : (
                    "Signup"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <div className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/sign-in"
                className="text-primary hover:underline underline-offset-4"
              >
                Sign in
              </Link>
            </div>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
