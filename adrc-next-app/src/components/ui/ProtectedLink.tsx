import { EditContext } from "@/app/layout";
import Link, { LinkProps } from "next/link";
import { useContext } from "react";
import { toast } from "sonner";

export default function ProtectedLink(
  props: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> &
    LinkProps & {
      children?: React.ReactNode;
    } & React.RefAttributes<HTMLAnchorElement>,
) {
  const { isEditting } = useContext(EditContext);

  return (
    <Link
      {...props}
      onClick={(e) => {
        if (isEditting) {
          e.preventDefault();
          toast.error(`Cannot navigate to link, current page is actively editting`);
        }
      }}
    ></Link>
  );
}
