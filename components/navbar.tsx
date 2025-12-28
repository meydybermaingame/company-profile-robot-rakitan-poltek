"use client";

import {
  Navbar as NextUINavbar,
  NavbarContent,
  NavbarBrand,
  NavbarItem,
} from "@nextui-org/navbar";
import { Button } from "@nextui-org/button";
import { Link } from "@nextui-org/link";
import { link as linkStyles } from "@nextui-org/theme";
import NextLink from "next/link";
import clsx from "clsx";
import { useState } from "react";
import { HamburgerIcon } from "@/components/HamburgerIcon";
import { Sidebar } from "@/components/Sidebar";
import { siteConfig } from "@/config/site";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <NextUINavbar
        position="sticky"
        maxWidth="full"
        className="dark:border-none border rounded-full max-w-[90%] md:max-w-[80%] flex items-center mx-auto mt-3 bg-opacity-20 backdrop-filter backdrop-blur-lg bg-white/10"
        classNames={{
          wrapper: "gap-4 md:gap-6 w-full justify-between !px-4",
        }}
      >
        {/* Left Side */}
        <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
          <NavbarItem>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex lg:hidden items-center justify-center border-2 border-white/30 rounded-lg p-3 hover:bg-white/10 hover:border-white/50 transition-all duration-300 hover:scale-110"
              aria-label="Toggle menu"
            >
              <HamburgerIcon isOpen={isMenuOpen} />
            </button>
          </NavbarItem>
          <NavbarBrand as="li" className="gap-3 max-w-fit">
            <NextLink className="flex justify-start items-center gap-1" href="/">
              <p className="font-bold text-white text-xl">🤖 Robot Rakitan</p>
            </NextLink>
          </NavbarBrand>
        </NavbarContent>

        {/* Right Side */}
        <NavbarContent
          className="hidden sm:flex basis-1/5 sm:basis-full"
          justify="end"
        >
          <ul className="hidden lg:flex gap-4 justify-start ml-2">
            {siteConfig.navItems.map((item) => (
              <NavbarItem key={item.href}>
                <NextLink
                  className={clsx(
                    linkStyles({ color: "foreground" }),
                    "data-[active=true]:text-primary data-[active=true]:font-medium text-white hover:text-blue-400 transition-colors"
                  )}
                  color="foreground"
                  href={item.href}
                >
                  {item.label}
                </NextLink>
              </NavbarItem>
            ))}
          </ul>
          <NavbarItem className="hidden md:flex gap-2">
            <Button
              as={Link}
              className="text-sm font-normal text-white bg-blue-600 shadow-lg"
              href="/get-started"
              color="primary"
              variant="shadow"
            >
              Hubungi Kami
            </Button>
          </NavbarItem>
        </NavbarContent>
      </NextUINavbar>

      {/* Custom Sidebar */}
      <Sidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};
