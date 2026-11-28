import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Use this Link instead of next/link: it adds /en or /fa to the address automatically.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
