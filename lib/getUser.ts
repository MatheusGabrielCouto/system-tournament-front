"use client";
import { IUser } from "@/models/userModel"

export default function getUser(): IUser | null {
  try {
    const user = sessionStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
}