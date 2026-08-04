"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Home,
  History,
  User,
} from "lucide-react";


const menus = [
  {
    label: "Home",
    href: "/dashboard",
    icon: Home,
  },
  {
    label: "Riwayat",
    href: "/history",
    icon: History,
  },
  {
    label: "Profile",
    href: "/profile",
    icon: User,
  },
];


export default function BottomNavigation() {

  const pathname = usePathname();


  return (
    <nav
      className="
        fixed
        bottom-0
        left-0
        right-0
        z-50
        mx-auto
        max-w-md

        rounded-t-2xl
        bg-white

        px-6
        py-3

        shadow-[0_-4px_20px_rgba(0,0,0,0.08)]
      "
    >

      <div className="flex justify-between">

        {menus.map((item) => {

          const Icon = item.icon;

          const active =
            pathname === item.href;


          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex
                flex-col
                items-center
                gap-1

                transition

                ${
                  active
                    ? "text-primary"
                    : "text-gray-400"
                }
              `}
            >

              <Icon
                size={22}
                strokeWidth={
                  active ? 2.5 : 2
                }
              />

              <span className="text-xs">
                {item.label}
              </span>

            </Link>
          );

        })}

      </div>

    </nav>
  );
}