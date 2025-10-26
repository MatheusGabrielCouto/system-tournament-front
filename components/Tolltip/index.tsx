import { ReactNode } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

interface IProps {
  children: ReactNode,
  description: string
}

export default function TolltipComponent({ children, description }: IProps) {
  return (
    <Tooltip>
      <TooltipTrigger>
        {children}
      </TooltipTrigger>
      <TooltipContent>
        {description}
      </TooltipContent>
    </Tooltip>
  )
}