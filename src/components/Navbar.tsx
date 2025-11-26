"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, MenuItem, HoveredLink } from "./ui/navbar-menu";
import { cn } from "@/utils/cn";

export default function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const t = localStorage.getItem("token");
    const r = localStorage.getItem("role");
    if (t && r) {
      setLoggedIn(true);
      setRole(r);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setLoggedIn(false);
    window.location.href = "/login";
  };

  const dashboardLink =
    role === "poster"
      ? "/dashboard/poster"
      : role === "doer"
      ? "/dashboard/doer"
      : "/dashboard/admin";

  return (
    <div
      className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}
    >
      <Menu setActive={setActive}>
        <Link href="/">
          <MenuItem setActive={setActive} active={active} item="Home" />
        </Link>

        {!loggedIn && (
          <>
            <Link href="/login">
              <MenuItem setActive={setActive} active={active} item="Login" />
            </Link>
            <Link href="/signup">
              <MenuItem setActive={setActive} active={active} item="Signup" />
            </Link>
          </>
        )}

        {loggedIn && (
          <>
            <Link href={dashboardLink}>
              <MenuItem
                setActive={setActive}
                active={active}
                item="Dashboard"
              />
            </Link>
            <div onClick={logout}>
              <MenuItem setActive={setActive} active={active} item="Logout" />
            </div>
          </>
        )}

        <Link href="/someworks">
          <MenuItem setActive={setActive} active={active} item="Some Works" />
        </Link>

        <Link href="/reviews">
          <MenuItem
            setActive={setActive}
            active={active}
            item="Student Voices"
          />
        </Link>

        <Link href="/case_studies">Case Studies</Link>

        {/* <Link href="/about">
          <MenuItem setActive={setActive} active={active} item="About" />
        </Link> */}
      </Menu>
    </div>
  );
}
