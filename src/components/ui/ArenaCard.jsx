import { forwardRef } from "react";

const ArenaCard = forwardRef(function ArenaCard(
  {
    as: Component = "div",
    interactive = true,
    className = "",
    children,
    ...props
  },
  ref
) {
  const classes = [
    "ca-card",
    interactive ? "ca-card-interactive" : "",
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

export default ArenaCard;
