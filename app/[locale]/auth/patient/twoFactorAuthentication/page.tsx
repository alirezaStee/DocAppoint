"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import logo from "@/public/images/login-logo.svg";
import phone from "@/public/images/phone.svg";
import backgroundImage from "@/public/images/doctor-login-desktop.svg";
import topRightImage from "@/public/images/Vector.svg";
import bottomLeftImage from "@/public/images/Vector.svg";
import TwoFactorAuth from "@/app/[locale]/components/doctor/TwoFactorAuth/TwoFactorAuth";
import mobilePhone from "@/public/images/mobile-phone.svg";
import healthcareProfessional from "@/public/images/healthcare-Professional.svg";
import healthcare from "@/public/images/healthcare.svg";
import heart from "@/public/images/heart.svg";
import Link from "next/link";
import CountDown from "@/app/[locale]/components/shared/CountDown/CountDown";
import DecorativeImage from "@/app/[locale]/components/doctor/DecorativeImage/DecorativeImage";
import { useRouter, useSearchParams } from "next/navigation";
import BasamidLogo from "@/app/[locale]/components/shared/Icons/BasamidLogo";
import { useLocale } from "next-intl";
import { useTranslations } from "use-intl";
import Button from "@/app/[locale]/components/shared/Button/Button";
import * as z from "zod/v4";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
const otpSchema = z.object({
  code: z.string().length(6, "CODE_LENGTH_ERROR")
});

type FormValues = z.infer<typeof otpSchema>;


const TwoFactorAuthentication: React.FC = () => {
  const locale = useLocale();
  const t = useTranslations("auth");
  const searchParams = useSearchParams();
  const router = useRouter();
  const phone = searchParams.get("phone") || "";
  
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    getValues
  } = useForm<FormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { code: "" }
  });

  useEffect(() => {
    if (!phone) {
      router.replace("login");
    }
  }, []);
  // timer

  const [codeArray, setCodeArray] = useState<string[]>(Array(6).fill(""));

  useEffect(() => {
    const fullCode = codeArray.join("");
    setValue("code", fullCode, { shouldValidate: true });
  }, [codeArray, setValue]);


  const verifyCode = async (fullCode: string) => {
    // try {
    //   const res = await fetch("/api/verify-code", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({ phone, fullCode }),
    //     credentials: "include",
    //   });

    //   if (res.ok) {
    //     router.push("profile");
    //   } else {
    //     alert(t("patient.twoFactorAuthentication.invalidCode"));
    //     setCodeArray(Array(6).fill(""));
    //   }
    // } catch (error) {
    //   alert(t("patient.twoFactorAuthentication.networkError"));
    // }
    console.log(fullCode)
            router.replace("/patient/profile");
  };

  const onSubmit = (data: FormValues) => {
    verifyCode(data.code);
  };

  const [counter, setCounter] = useState(60);
  useEffect(() => {
    let interval;
    if (counter > 0) {
      interval = setInterval(() => {
        setCounter((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [counter]);

  const handleResendCode = async () => {
    if (counter > 0) return;

    setCounter(60);
    try {
      const res = await fetch("/api/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });
      if (!res.ok) {
        alert("خطا در ارسال مجدد کد!");
      }
    } catch (error) {
      console.error("Error resending code:", error);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gray-100 ">
      <DecorativeImage
        src={topRightImage}
        alt="Top Right Decoration"
        position="top-0 right-0"
      />

      <DecorativeImage
        src={bottomLeftImage}
        alt="Bottom Left Decoration"
        position="bottom-0 left-0"
      />

      <div className="flex max-w-full flex-col p-4 sm:p-6 lg:flex-row lg:p-8">
        <div className="relative w-full max-w-sm rounded-lg bg-white p-6 shadow-2xl  lg:w-1/2 lg:max-w-md ">
          {/* logo for moblie design */}
          <DecorativeImage
            src={mobilePhone}
            alt="Mobile Decoration"
            position="-left-3 -top-5 lg:hidden"
            width={50}
            height={50}
          />
          <DecorativeImage
            src={heart}
            alt="Heart Decoration"
            position="-right-3 -top-[16.5px] lg:hidden"
            width={50}
            height={50}
          />
          <DecorativeImage
            src={healthcareProfessional}
            alt="Healthcare Professional Decoration"
            position="-bottom-[16.5px] -right-3 lg:hidden"
            width={50}
            height={50}
          />
          <DecorativeImage
            src={healthcare}
            alt="Healthcare Decoration"
            position="-bottom-[16.5px] -left-3 lg:hidden"
            width={50}
            height={50}
          />

          {/* basamid logo */}
          <div className="mb-11 flex justify-center">
            <BasamidLogo
              language={locale as "ar" | "fa" | "en"}
              className="h-44 w-28"
            />
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label className="mb-2 flex items-center text-sm font-semibold text-oceanDepth">
            {t("patient.twoFactorAuthentication.title", { phone })}
          </label>

          <Controller
            name="code"
            control={control}
            render={({ field }) => (
              <TwoFactorAuth
                code={codeArray}
                setCode={setCodeArray}
                onComplete={() => verifyCode(getValues("code"))}
              />
            )}
          />
          
          {errors.code && (
            <p className="mt-2 text-sm text-red-500">
             
            </p>
          )}
        </div>
            <div className="mb-3 mt-10 flex w-full justify-center">
              <Button
                variant="green"
                title={t("patient.twoFactorAuthentication.submitTitle")}
                className="w-32 text-nowrap disabled:bg-green-300"
                disabled={!codeArray.every(digit => digit !== "") || isSubmitting}
              />
            </div>
            <div className="mt-5 flex items-center justify-around">
              <div
                className={`${
                  counter !== 0 ? "cursor-not-allowed" : "cursor-pointer"
                }`}
              >
                <button
                  onClick={handleResendCode}
                  className={`text-xs font-semibold  hover:text-[#28a66b] lg:text-sm ${
                    counter !== 0
                      ? " pointer-events-none text-green-300"
                      : "pointer-events-auto cursor-pointer text-mintGreen"
                  }`}
                >
                  {t("patient.twoFactorAuthentication.resentcodeTitle")}
                </button>
              </div>
              <div>
                <Link
                  href={"/auth/patient/login"}
                  className="text-xs font-semibold text-mintGreen hover:text-[#28a66b] lg:text-sm"
                >
                  {t("patient.twoFactorAuthentication.changephoneTitle")}
                </Link>
              </div>
            </div>

            <div className="flex translate-y-9 items-center justify-center">
              <CountDown
                initialCount={60}
                strokeWidth={1.5}
                counter={counter}
              />
            </div>
          </form>
        </div>
        <div className="hidden transform lg:block lg:w-1/2 ltr:translate-x-[30%] rtl:translate-x-[-30%]">
          <Image
            src={backgroundImage}
            alt="Desktop Image"
            width={500}
            height={500}
            className="opacity-100 ltr:scale-x-[-1]"
          />
        </div>
      </div>
    </div>
  );
};

export default TwoFactorAuthentication;
