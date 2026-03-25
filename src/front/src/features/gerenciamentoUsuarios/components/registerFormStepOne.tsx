import { useState } from "react"
import { Button, Card, Input } from "../../../components"
import passwordMatch from "../../../utils/passwordMatch"
import { validateEmail } from "../../../utils/validation"

interface StepOneProps {
    setStep: (step: number) => void
    formData: {
        nome: string
        email: string
        senha: string
        confirmarSenha: string
    }
    setFormData: (formData: Partial<StepOneProps["formData"]>) => void
}

const RegisterFormStepOne: React.FC<StepOneProps> = ({ setStep, formData, setFormData }) => {
    const { nome, email, senha, confirmarSenha } = formData
    const [error, setError] = useState<boolean>(false)
    const [errorEmail, setErrorEmail] = useState<boolean>(false)

    const handleContinue = () => {
        if (!passwordMatch(senha, confirmarSenha)) {
            setError(true)
            return
        }
        if (!validateEmail(email)) {
            setErrorEmail(true)
            return
        }
        if (nome === "" || email === "" || senha === "" || confirmarSenha === "") {
            setError(true)
            setErrorEmail(true)
            return
        }
        setStep(2)
    }
    return (
        <div>
            <Card className="flex flex-col gap-4 p-10 items-center w-96">
                <div>
                    <h2 className="font-bold text-3xl text-center">Cadastre-se!</h2>
                </div>
                <Input label="Nome" type="text" placeholder="Digite seu nome" value={nome} onChange={(e) => setFormData({ nome: e.target.value })} />
                <Input label="Email" type="email" placeholder="Digite seu email" value={email} onChange={(e) => setFormData({ email: e.target.value })} error={errorEmail} errorMessage="Email mal formatado." />
                <Input label="Senha" type="password" placeholder="Digite sua senha" value={senha} onChange={(e) => setFormData({ senha: e.target.value })} error={error} />
                <Input label="Confirmar Senha" type="password" placeholder="Digite sua senha" value={confirmarSenha} onChange={(e) => setFormData({ confirmarSenha: e.target.value })} error={error} errorMessage="As senhas não coincidem" />
                <Button text={"Continuar"} className="mt-2" width="w-2/3" onClick={handleContinue} />
                <a href="/" className="text-center text-sm text-[#D38E6B]">Já tem uma conta ? <strong className="text-[#D38E6B]">Faça login</strong></a>
            </Card>
        </div>
    )
}

export default RegisterFormStepOne