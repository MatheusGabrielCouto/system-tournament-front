import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useContext, useState } from "react"
import AuthContext from "@/provider/AuthContext"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { create_account_schema } from "@/schemas/create-account"
import { Label } from "./ui/label"
import { InferType } from "yup"
import { createUserAccount } from "@/services/create-account.service"
import { toast } from "react-toastify"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const {handleSignInUser} = useContext(AuthContext)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [createAccount, setCreateAccount] = useState(false)

  const {
      register,
      formState: {errors},
      handleSubmit,
    } = useForm({
      resolver: yupResolver(create_account_schema)
    })

  const handleLogin = () => {
    setLoading(true)
    handleSignInUser({
      email, password,
      setLoading
    })
  }

  const onSubmit = async (dataForm: InferType<typeof create_account_schema>) => {
    setLoading(true)
    const { data } = await createUserAccount(dataForm)

    if (data) {
      toast.success("Cadastro realizado com sucesso!")
      handleSignInUser({
        email: dataForm.email,
        password: dataForm.password,
        setLoading: setLoading
      })
    } else {
      toast.error("Erro ao realizar o cadastro")
    }

    setLoading(false)
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">{createAccount ? 'Cadastro' : 'Bem vindo'}</CardTitle>
          {/* <CardDescription>
            Login with your Apple or Google account
          </CardDescription> */}
        </CardHeader>
        <CardContent>
          {
            !createAccount ? (
              <form action={handleLogin}>
                <FieldGroup>
                  {/* <Field>
                    <Button variant="outline" type="button">
                      <div>
                        <PiIcon />
                      </div>
                      Entrar com o Discord
                    </Button>
                    <Button variant="outline" type="button">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <path
                          d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                          fill="currentColor"
                        />
                      </svg>
                      Entrar com o Google
                    </Button>
                  </Field> */}
                  {/* <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                    Ou continua com
                  </FieldSeparator> */}
                  <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={({target}) => setEmail(target.value)}
                      placeholder="m@example.com"
                      required
                    />
                  </Field>
                  <Field>
                    <div className="flex items-center">
                      <FieldLabel htmlFor="password">Senha</FieldLabel>
                      {/* <a
                        href="#"
                        className="ml-auto text-sm underline-offset-4 hover:underline"
                      >
                        Esqueceu sua senha?
                      </a> */}
                    </div>
                    <Input 
                      id="password" 
                      type="password" 
                      required 
                      value={password}
                      onChange={({target}) => setPassword(target.value)}
                    />
                  </Field>
                  <Field>
                    <Button loading={loading} type="submit">Entrar</Button>
                    <FieldDescription className="text-center">
                      Não tem conta? <b className="cursor-pointer" onClick={() => setCreateAccount(true)}>Cadastre-se</b>
                    </FieldDescription>
                  </Field>
                </FieldGroup>
              </form>
            ) : (
              <form method='' onSubmit={handleSubmit(onSubmit)} className="mb-4 flex flex-col gap-4">
                <div>
                  <Label className="pb-1">Nome</Label>
                  <Input {...register('name')} />
                  <p className="text-xs text-red-400">{errors.name?.message}</p>
                </div>
                <div>
                  <Label className="pb-1">Email</Label>
                  <Input {...register('email')} />
                  <p className="text-xs text-red-400">{errors.email?.message}</p>
                </div>
                <div className="flex flex-col w-full gap-4">
                  <div className="flex-1">
                    <Label className="pb-1">Senha</Label>
                    <Input type="password" {...register('password')} />
                    <p className="text-xs text-red-400">{errors.password?.message}</p>
                  </div>
                  <div className="flex-1">
                    <Label className="pb-1">Confirmar Senha</Label>
                    <Input type="password" {...register('confirmPassword')} />
                    <p className="text-xs text-red-400">{errors.confirmPassword?.message}</p>
                  </div>
                </div>
                <div className="flex flex-col w-full items-center gap-3">
                  <Button className="w-full" loading={loading}>Enviar</Button>
                  <FieldDescription className="text-center">
                    Possui conta? <b className="cursor-pointer" onClick={() => setCreateAccount(false)}>Entrar</b>
                  </FieldDescription>
                </div>
              </form>
            )
          }
        </CardContent>
      </Card>
      {/* <FieldDescription className="px-6 text-center">
        Ao entrar, você aceita os <a href="#">Termos de serviço</a>{" "}
        e as <a href="#">Politicas de privacidade</a>.
      </FieldDescription> */}
    </div>
  )
}
