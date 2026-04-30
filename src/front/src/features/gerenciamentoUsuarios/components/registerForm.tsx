import { useState } from "react"
import { useNavigate } from "react-router-dom"
import RegisterFormStepOne from "./registerFormStepOne"
import RegisterFormStepTwo from "./registerFormStepTwo"
import { useAuth } from "../../../contexts/AuthContext"
import { getApiErrorMessage } from "../../../services/auth"
import type { UserType } from "../../../types/auth"
import { clearMask } from "../../../utils/masks"

const RegisterForm = () => {
    const navigate = useNavigate()
    const { register } = useAuth()
    const [step, setStep] = useState(1)
    const [isLoading, setIsLoading] = useState(false)
    const [submitError, setSubmitError] = useState("")
    const [formData, setFormData] = useState({
        nome: "",
        email: "",
        senha: "",
        confirmarSenha: "",
        telefone: "",
        tipo: "",
        doc: ""
    })

    const updateFormData = (newData: Partial<typeof formData>) => {
        setFormData((prevData) => ({ ...prevData, ...newData }))
    }

    const handleRegister = async () => {
        if (!formData.telefone || !formData.tipo || !formData.doc) {
            setSubmitError("Preencha telefone, tipo e documento.")
            return
        }

        setSubmitError("")
        setIsLoading(true)

        try {
            await register({
                nome: formData.nome.trim(),
                email: formData.email.trim().toLowerCase(),
                senha: formData.senha,
                telefone: clearMask(formData.telefone),
                tipo: (formData.tipo === "cliente" ? "Cliente" : "Dono") as UserType,
                documento: clearMask(formData.doc),
            })
            navigate("/home", { replace: true })
        } catch (error) {
            setSubmitError(getApiErrorMessage(error, "Nao foi possivel concluir cadastro."))
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            {step === 1 && <RegisterFormStepOne setStep={setStep} formData={formData} setFormData={updateFormData} />}
            {step === 2 && (
                <RegisterFormStepTwo
                    formData={formData}
                    setFormData={updateFormData}
                    handleRegister={handleRegister}
                    setStep={setStep}
                    isLoading={isLoading}
                    submitError={submitError}
                />
            )}
        </>
    )
}

export default RegisterForm
