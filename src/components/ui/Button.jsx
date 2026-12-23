import { forwardRef } from "react";

const VARIANT_CLASSES = {
  cta: "ca-btn-cta",
  primary: "ca-btn-primary",
  secondary: "ca-btn-secondary",
  ghost: "ca-btn-ghost",
};

const SIZE_CLASSES = {
  sm: "ca-btn-sm",
  md: "ca-btn-md",
  lg: "ca-btn-lg",
};

const Button = forwardRef(function Button(
  {
    as: Component = "button",
    variant = "primary",
    size = "md",
    className = "",
    children,
    ...props
  },
  ref
) {
  const classes = [
    "ca-btn",
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component ref={ref} className={classes} {...props}>
      {children}
    </Component>
  );
});

export default Button;
