import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/** `primary` is for dark sections, `dark` for light ones. */
type ButtonVariant = "primary" | "dark";

type ButtonOwnProps = {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

type ButtonAsButtonProps = ButtonOwnProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & { href?: never };

type ButtonAsAnchorProps = ButtonOwnProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> & { href: string };

type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps;

const variantClass: Record<ButtonVariant, string> = {
  primary: "",
  dark: "cut-dark",
};

/** A piece of cut paper you can press. The `cut` class lifts it, and drops it onto its shadow when pressed. */
export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  const classes = ["cut", variantClass[variant], className].filter(Boolean).join(" ");

  if (props.href !== undefined) {
    const { href, ...anchorProps } = props as Omit<ButtonAsAnchorProps, keyof ButtonOwnProps>;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { type = "button", ...buttonProps } = props as Omit<ButtonAsButtonProps, keyof ButtonOwnProps>;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
