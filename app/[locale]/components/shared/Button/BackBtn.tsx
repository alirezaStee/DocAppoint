"use client"
import { useRouter } from "next/navigation";
import Button, { ButtonProps } from "./Button";

export default function BackBtn({...props}:ButtonProps) {
  const router = useRouter();

  return <Button {...props} variant="none" onClick={() => router.back()}/>;
}
