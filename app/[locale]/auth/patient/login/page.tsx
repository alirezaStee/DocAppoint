"use client";
import React from "react";
import Image from "next/image";
import logo from "@/public/images/login-logo.svg";
import phoneIcon from "@/public/images/phone.svg";
import backgroundImage from "@/public/images/doctor-login-desktop.svg";
import topRightImage from "@/public/images/Vector.svg";
import bottomLeftImage from "@/public/images/Vector.svg";
import mobilePhone from "@/public/images/mobile-phone.svg";
import healthcareProfessional from "@/public/images/healthcare-Professional.svg";
import healthcare from "@/public/images/healthcare.svg";
import heart from "@/public/images/heart.svg";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import Button from "@/app/[locale]/components/shared/Button/Button";
import BasamidLogo from "@/app/[locale]/components/shared/Icons/BasamidLogo";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod/v4";
import InputField from "@/app/[locale]/components/doctor/InputField/InputField";
import DecorativeImage from "@/app/[locale]/components/doctor/DecorativeImage/DecorativeImage";
import LocaleSwitcher from "@/app/[locale]/components/shared/LanguageSwitcher/LanguageSwitcher";

const LoginPage: React.FC = () => {
  const t = useTranslations("auth");
  const locale = useLocale();
  const router = useRouter();

  const phoneSchema = z.object({
    phone: z
      .string()
      .min(11, t("patient.login.errors.validation.phone.min", { length: 11 }))
      .max(11, t("patient.login.errors.validation.phone.max", { length: 11 }))
      .refine(
        (val) => val.startsWith("09"),
        t("patient.login.errors.validation.phone.startWith09")
      ),
  });

  type FormValues = z.infer<typeof phoneSchema>;

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { phone: "" },
  });

  const handleFormSubmit = async (data: FormValues) => {
    try {
      // const res = await fetch("/api/send-code", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ phone: data.phone }),
      // });

      if (true) {
        router.push(`twoFactorAuthentication?phone=${data.phone}`);
      } else {
        alert(t("patient.login.errors.sendCodeError"));
      }
    } catch (error) {
      alert(t("patient.login.errors.networkError"));
    }
  };

  const formatPhoneInput = (value: string) => {
    const onlyNumbers = value.replace(/[^0-9]/g, "");
    if (onlyNumbers.length > 1 && onlyNumbers.slice(0, 2) !== "09") {
      return "";
    }
    return onlyNumbers;
  };

  return (
    <div className=" flex min-h-screen items-center justify-center bg-gray-100 ">
      <div className="relative flex w-full max-w-full flex-col items-center justify-center p-4 lg:w-auto lg:flex-row">
        <div className="relative w-full  max-w-sm rounded-lg  p-6 shadow-2xl  lg:w-1/2 lg:max-w-md bg-white">
          <div className="absolute lg:hidden -bottom-[17%] right-0 left-0  flex justify-center lg:bottom-10 lg:ltr:right-16 lg:rtl:left-16">
            {" "}
            <LocaleSwitcher />
          </div>
          {/* Decorative Images */}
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

          {/* Logo */}
          <div className="mb-11 flex justify-center">
            <BasamidLogo
              language={locale as "ar" | "fa" | "en"}
              className="h-44 w-28"
            />
          </div>

          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <div className="">
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <InputField
                    id="username"
                    type="tel"
                    placeholder={t("patient.login.placeHolder")}
                    label={t("patient.login.title")}
                    inputMode="numeric"
                    pattern="09[0-9]{9}"
                    icon={
                      <Image
                        src={phoneIcon}
                        alt="User Icon"
                        className="ltr:mr-2 rtl:ml-2"
                        priority
                      />
                    }
                    value={field.value}
                    onChange={(e) => {
                      const formatted = formatPhoneInput(e.target.value);
                      field.onChange(formatted);
                    }}
                    style={{
                      fontFeatureSettings: '"knum" on',
                      direction:
                        locale === "fa" || locale === "ar" ? "rtl" : "ltr",
                    }}
                  />
                )}
              />
              <span className="text-xs text-red-500">
                {errors.phone?.message}
              </span>
            </div>

            <div className="mb-3 mt-20 flex w-full justify-center">
              <Button
                variant="green"
                title={
                  isSubmitting
                    ? t("patient.login.btnTitleLoading")
                    : t("patient.login.btnTitle")
                }
                type="submit"
                className="w-32 text-nowrap"
                disabled={isSubmitting}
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
      <div className="absolute hidden lg:block lg:bottom-10 lg:ltr:right-16 lg:rtl:left-16">
        {" "}
        <LocaleSwitcher />
      </div>
    </div>
  );
};

export default LoginPage;
