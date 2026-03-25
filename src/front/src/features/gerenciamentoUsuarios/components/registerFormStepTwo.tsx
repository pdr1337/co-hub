import { Button, Card, Input, Select } from "../../../components"
import { maskCPFCNPJ, maskPhone } from "../../../utils/masks"

interface StepTwoProps {
    formData: {
        telefone: string
        tipo: string
        doc: string
    }
    setFormData: (formData: Partial<StepTwoProps["formData"]>) => void
    handleRegister: () => void
}


const RegisterFormStepTwo: React.FC<StepTwoProps> = ({ formData, setFormData, handleRegister }) => {
    const { telefone, tipo, doc } = formData
    const opcoes = [{ key: "cliente", value: "Cliente" }, { key: "dono", value: "Dono de Coworking" }]

    return (
        <div>
            <Card className="flex flex-col gap-4 p-10 items-center w-96">
                <div>
                    <h2 className="font-bold text-3xl text-center">Cadastre-se!</h2>
                </div>
                <Input label="Telefone" type="tel" placeholder="Digite seu telefone" value={telefone} onChange={(e) => { setFormData({ telefone: maskPhone(e.target.value) }) }} />
                <Select label="Tipo de usuário" options={opcoes} value={tipo} onChange={(value) => setFormData({ tipo: value })} />
                <Input label="Documento" type="text" placeholder="Digite seu CPF/CNPJ" value={doc} onChange={(e) => { setFormData({ doc: maskCPFCNPJ(e.target.value) }) }} />
                <Button text={"Finalizar"} className="mt-2" width="w-2/3" onClick={handleRegister} />
                <a href="/" className="text-center text-sm text-[#D38E6B]">Já tem uma conta ? <strong className="text-[#D38E6B]">Faça login</strong></a>
            </Card>
        </div>
    )
}

export default RegisterFormStepTwo