import * as React from "react"

import { cn } from "@/lib/utils"
import { EyeClosedIcon, EyeIcon } from "lucide-react"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  const [eyeOff, setEyeOff] = React.useState(true)
  return (
    <div className="relative">
      <input
        type={type === 'password' ? !eyeOff ? 'text' : 'password' : type}
        data-slot="input"
        className={cn(
          "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          className
        )}
        {...props}
      />
      {
        type === 'password' && (
          <div className="absolute right-2 top-[50%] translate-y-[-50%] cursor-pointer" onClick={() => setEyeOff(!eyeOff)}>
            {
              eyeOff ? <EyeIcon width={15} /> : <EyeClosedIcon width={15} />
            }
          </div>
        )
      }
    </div>
  )
}

export { Input }
