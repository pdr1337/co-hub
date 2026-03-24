import { useState } from "react"
import RegisterFormStepOne from "./registerFormStepOne"
import RegisterFormStepTwo from "./registerFormStepTwo"

const RegisterForm = () => {
    const [step, setStep] = useState(1)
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

    const handleRegister = () => {
        console.log(formData)
    }

    return (
        <>
            {step === 1 && <RegisterFormStepOne setStep={setStep} formData={formData} setFormData={updateFormData} />}
            {step === 2 && <RegisterFormStepTwo formData={formData} setFormData={updateFormData} handleRegister={handleRegister} />}
        </>
    )
}

export default RegisterForm