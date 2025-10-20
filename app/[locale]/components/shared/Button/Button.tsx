import Link from "next/link";
import React, { ButtonHTMLAttributes, ForwardedRef, forwardRef } from "react";

type ButtonVariant =
  | "green"
  | "red"
  | "orange"
  | "oceanDepth"
  | "none"
  | "lavenderMist"
  | "skyBlue"
  | "darkGreen";
export type ButtonIconPosition = "left" | "right" | "center";
export type IconSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: ButtonVariant;
  icon?: React.ReactNode;
  iconPosition?: ButtonIconPosition;
  fullWidth?: boolean;
  title?: string;
  titleClassname?: string;
  link?: boolean;
  href?: string;
  padding?: string;
  fontSize?: string;
  iconSize?: IconSize;
}

const iconSizeClasses: Record<IconSize, string> = {
  xs: "[&>svg]:h-3 [&>svg]:w-3",
  sm: "[&>svg]:h-4 [&>svg]:w-4",
  md: "[&>svg]:h-5 [&>svg]:w-5",
  lg: "[&>svg]:h-6 [&>svg]:w-6",
  xl: "[&>svg]:h-7 [&>svg]:w-7",
};

const variantClasses: Record<ButtonVariant, string> = {
  orange: "bg-goldenSun hover:bg-orange-500 focus:ring-orange-300 text-white",
  red: "bg-coralPink hover:bg-red-500 focus:ring-red-300 text-white",
  green: "bg-mintGreen hover:bg-green-600 focus:ring-green-300 text-white",
  oceanDepth: "bg-oceanDepth hover:bg-sky-900 focus:ring-sky-300 text-white",
  lavenderMist: "bg-lavenderMist hover:bg-violet-800 text-white",
  skyBlue: "bg-skyBlue hover:bg-sky-500 text-white",
  darkGreen: "bg-[#0A5C36] hover:bg-green-700 text-white",
  none: "",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-lg focus:ring-2 focus:outline-none transition-colors duration-200";

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(
    {
      variant,
      icon,
      iconPosition = "left",
      className,
      children,
      title,
      titleClassname,
      link = false,
      href = "#",
      padding = "px-3 py-2 md:px-5 md:py-3",
      fontSize = "text-xs md:text-sm",
      iconSize = "sm",
      ...props
    }: ButtonProps,
    ref: ForwardedRef<HTMLButtonElement | HTMLAnchorElement>
  ) {
    const combinedClasses = `
      ${baseClasses}
      ${variantClasses[variant]}
      ${className || ""}
      ${padding}
      ${fontSize}
      ${props.fullWidth ? "w-full" : ""}
    `;

    const iconClass = iconSizeClasses[iconSize];

    const content = (
      <>
        {icon && iconPosition === "left" && (
          <span className={`ltr:mr-2 rtl:ml-2 ${iconClass}`}>{icon}</span>
        )}
        <span className={titleClassname}>{title || children}</span>
        {icon && iconPosition === "center" && (
          <span className={`mx-2 ${iconClass}`}>{icon}</span>
        )}
        {icon && iconPosition === "right" && (
          <span className={`ltr:ml-2 rtl:mr-2 ${iconClass}`}>{icon}</span>
        )}
      </>
    );

    if (link) {
      return (
        <Link
          href={href}
          className={combinedClasses}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
          ref={ref as React.Ref<HTMLAnchorElement>}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        className={combinedClasses}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        ref={ref as React.Ref<HTMLButtonElement>}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;