import { Button, Card, Input } from "../../../components"
import logo from "../../../assets/logo.png"
import { useState } from "react"

const LoginForm = () => {
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [lembrar, setLembrar] = useState<boolean>(false)

    const handleLogin = () => {
        console.log(email, senha, lembrar)
    }

    return (
        <>
            <div>
                <Card className="flex flex-col gap-4 p-10">
                    <div>
                        <img src={logo} alt="Logo" className="w-96" />
                        <h2 className="font-bold text-3xl text-center">Bem vindo!</h2>
                    </div>
                    <Input label="Email" type="email" placeholder="Digite seu email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <Input label="Senha" type="password" placeholder="Digite sua senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 ml-4">
                            <input type="checkbox" name="lembrar" id="lembrar" checked={lembrar} onChange={(e) => setLembrar(e.target.checked)} />
                            <label htmlFor="lembrar" className="text-sm">Lembrar de mim</label>
                        </div>
                        <a href="#" className="text-right text-sm text-[#D38E6B] mr-4">Esqueceu sua senha ?</a>
                    </div>
                    <Button text={"Login"} className="mt-2" onClick={handleLogin} />
                    <a href="/register" className="text-center text-sm text-[#D38E6B]">Não tem uma conta ? <strong className="text-[#D38E6B]">Faça seu cadastro</strong></a>
                </Card>
            </div>
        </>
    )
}

export default LoginForm