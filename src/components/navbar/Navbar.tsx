"use client";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  FaChevronDown,
  FaHeart,
  FaShoppingCart,
  FaUserCircle,
} from "react-icons/fa";
import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import Button from "../ui/button";
import { categories } from "@/constants/dummySneakers";

interface NavbarProps {
  variant?: "transparent" | "solid";
}
export const navLinks = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: "/products",
    label: "Products",
  },
  
];

// Placeholder cart items — replace with real cart state later
const cartItems = [
  { id: 1, name: "Air Jordan 1 Retro High", size: "42", qty: 1, price: 170 },
  { id: 2, name: "Nike Dunk Low Panda", size: "43", qty: 1, price: 110 },
];

const Navbar = ({ variant = "transparent" }: NavbarProps) => {
  const isTransparent = variant === "transparent";
  const [isOpen, setIsOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );

  return (
    <section
      className={`top-0 left-0 z-50 w-full 
        ${isTransparent ? "absolute" : "sticky border-b border-black/5 bg-card"}
    `}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <nav
          className={`flex h-20 items-center justify-between ${isTransparent ? "mt-6 rounded-3xl border border-white/10 bg-white/5 px-6 backdrop-blur-2xl" : "px-0"}`}
        >
          {/* Logo*/}
          <Link href="/" className="flex items-center text-2xl font-semibold">
            <span className={isTransparent ? "text-gray-300" : "text-text"}>
              SNEAKER
            </span>
            <span className="bg-primary text-white px-2 py-1 rounded-tr-2xl rounded-bl-2xl ml-1">
              HEAD
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition hover:text-primary ${
                  isTransparent ? "text-white/80" : "text-text/70"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Categories Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger
                className={`group flex items-center gap-1.5 text-sm font-medium transition outline-none cursor-pointer hover:text-primary ${
                  isTransparent ? "text-white/80" : "text-text/70"
                }`}
              >
                <span>Categories</span>
                <FaChevronDown
                  size={10}
                  className="transition-transform duration-200 group-data-popup-open:rotate-180 opacity-70"
                />
              </DropdownMenuTrigger>

              <DropdownMenuContent align="start" className="w-48 p-1.5">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Shoe Brands</DropdownMenuLabel>
                  {categories.map((cat) => (
                    <DropdownMenuItem key={cat.slug} className="cursor-pointer">
                      <Link
                        href={`/products?category=${cat.slug}`}
                        className="flex w-full items-center justify-between"
                      >
                        <span>{cat.name}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer">
                  <Link
                    href="/products"
                    className="flex w-full items-center justify-between text-xs font-semibold text-primary"
                  >
                    <span>All Brands</span>
                    <span>→</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          {/* Desktop actions */}
          <div className="hidden items-center gap-4 lg:flex">
            {/* Cart Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger>
                <div className="inline-flex items-center justify-center gap-2 h-13 px-6 rounded-2xl font-semibold transition-all duration-300 cursor-pointer border border-black/10 bg-card text-text hover:border-primary hover:text-primary">
                  <div className="relative">
                    <FaShoppingCart size={20} />
                    {cartItems.length > 0 && (
                      <span className="absolute -right-1 -top-4.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                        {cartItems.length}
                      </span>
                    )}
                  </div>
                  Cart
                </div>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-72">
                {cartItems.length === 0 ? (
                  <div className="px-3 py-6 text-center text-sm text-muted-foreground">
                    Your cart is empty
                  </div>
                ) : (
                  <>
                    {cartItems.map((item) => (
                      <DropdownMenuItem
                        key={item.id}
                        className="flex flex-col items-start gap-0.5 py-2"
                      >
                        <span className="text-sm font-medium">{item.name}</span>
                        <span className="text-xs text-muted-foreground">
                          Size: {item.size} · Qty: {item.qty} · ${item.price}
                        </span>
                      </DropdownMenuItem>
                    ))}

                    <DropdownMenuSeparator />

                    <div className="flex items-center justify-between px-1.5 py-1.5">
                      <span className="text-sm font-semibold">Total</span>
                      <span className="text-sm font-semibold">
                        ${cartTotal}
                      </span>
                    </div>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem className="p-0">
                      <Link
                        href="/cart"
                        className="flex w-full items-center justify-center rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white transition hover:bg-primary/90"
                      >
                        View Cart
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Account */}
            <DropdownMenu>
              <DropdownMenuTrigger>
                <div className="inline-flex items-center justify-center gap-2 h-13 px-6 rounded-2xl font-semibold transition-all duration-300 cursor-pointer border border-black/10 bg-card text-text hover:border-primary hover:text-primary">
                  <span>
                    <FaUserCircle size={20} />
                  </span>
                  Account
                </div>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>
                  <Link href="/login" className="w-full">
                    Login
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <Link href="/register" className="w-full">
                    Create account
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator />
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          {/*mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              className={`flex h-11 w-11 items-center justify-center rounded-2xl transition ${isTransparent ? "border border-white/10 bg-white/5 text-white" : "border border-black/10 bg-background text-text"}`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <IoClose size={24} /> : <HiOutlineMenuAlt3 size={24} />}
            </button>
          </div>
        </nav>
        {/* Mobile menu */}
        {isOpen && (
          <div
            className={`mt-4 rounded-3xl p-6 backdrop-blur-2xl lg:hidden ${isTransparent ? "border border-white/10 bg-secondary/95" : "border border-black/5 bg-secondary/90"}`}
          >
            <div className="flex flex-col gap-4 text-text">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`transition hover:text-primary ${
                    isTransparent ? "text-text/70" : "text-primary/70"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* Mobile Categories Collapsible */}
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className={`flex items-center justify-between transition hover:text-primary ${
                    isTransparent ? "text-text/70" : "text-primary/70"
                  }`}
                >
                  <span>Categories</span>
                  <FaChevronDown
                    size={12}
                    className={`transition-transform duration-200 ${
                      isCategoryOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isCategoryOpen && (
                  <div className="ml-3 mt-1 flex flex-col gap-2.5 border-l-2 border-primary/30 pl-3">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/products?category=${cat.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="text-sm opacity-80 transition hover:opacity-100 hover:text-primary"
                      >
                        {cat.name}
                      </Link>
                    ))}
                    <Link
                      href="/products"
                      onClick={() => setIsOpen(false)}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      All Brands →
                    </Link>
                  </div>
                )}
              </div>

              <Button
                icon={<FaHeart />}
                iconPosition="left"
                variant="outline"
                className="cursor-pointer"
              />

              <div className="mt-2 flex flex-col gap-3">
                <Button>Login</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Navbar;
