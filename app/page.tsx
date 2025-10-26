"use client"

import { LoginForm } from "@/components/login-form";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex flex-col items-center gap-2 self-center ">
          {/* <div className="">
            <Image width={100} height={100} src={'./logo.svg'} alt="" />
          </div> */}
          <div className="flex gap-4">
            {/* <div className="m-auto">
              <Image width={200} height={100} src={'./logo.svg'} alt="" />
            </div> */}
            <div className="m-auto">
              <Image width={200} height={0} src={'./logo2.svg'} alt="" />
            </div>
          </div>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
