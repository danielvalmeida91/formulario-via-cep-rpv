import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

const RULES = z.object({
    cpf: z.string().min(11, 'CPF deve conter 11 caracteres.'),
    nome: z.string().min(1, 'Campo obrigatório.'),
    cep: z.string().min(8, 'Mínimo 8 caracteres.'),
    rua: z.string().min(1, 'Campo obrigatório.'),
    numero: z.string().min(1, 'Campo obrigatório.'),
    complemento: z.string().optional(),
    bairro: z.string().min(1, 'Campo obrigatório.'),
    cidade: z.string().min(1, 'Campo obrigatório.'),
    estado: z.string().min(1, 'Campo obrigatório.')
})

type TypeForm = z.infer<typeof RULES>

export function Cadastro() {

    const {
        handleSubmit,
        formState: { errors },
        register,
        reset,
        watch,
        setValue,
        setFocus
    } = useForm<TypeForm>({
        resolver: zodResolver(RULES)
    })

    function onSubmit(formData: TypeForm) {
        console.log('Form Data: ', formData)
        const formattedFormData = {
            ...formData,
            cpf: formData.cpf.replace(/\D/g, ''),
            cep: formData.cep.replace(/\D/g, '')
        }
        console.log('FORMATADO -> ', formattedFormData)
    }

    function limpaCamposFormulario(campos: TypeForm[keyof Omit<TypeForm, 'complemento'>][]) {
        campos.forEach(campo => setValue(campo, ''))
    }

    async function buscaCep() {
        const formCep = watch('cep').replace(/\D/g, '')
        if (formCep.length !== 8) return;

        // URL viacep https://viacep.com.br/ws/36770271/json/
        const response = await fetch(`https://viacep.com.br/ws/${formCep}/json`)
        const dadosResponse = await response.json()

        if (dadosResponse.erro === "true") {
            limpaCamposFormulario(['cidade', 'bairro', 'rua', 'estado'])
            alert('CEP Inválido!')
            setTimeout(() => setFocus('cep'), 0)
            return
        };

        setValue("cidade", dadosResponse.localidade)
        setValue("bairro", dadosResponse.bairro)
        setValue("rua", dadosResponse.logradouro)
        setValue("estado", dadosResponse.uf)
    }

    function formataCPF(cpf: string) {
        let digitos = cpf.replace(/\D/g, '').slice(0, 11)

        if (digitos.length <= 3) return digitos
        if (digitos.length <= 6) return `${digitos.slice(0, 3)}.${digitos.slice(3)}`
        if (digitos.length <= 9) return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6)}`
        return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6, 9)}-${digitos.slice(9)}`
    }

    function formataCEP(cep: string) {
        let digitos = cep.replace(/\D/g, '')

        if (digitos.length <= 5) return digitos
        return `${digitos.slice(0, 5)}-${digitos.slice(5)}`
    }

    function format(type: 'cpf' | 'cep', value: string) {
        if (type === 'cpf') return formataCPF(value)
        if (type === 'cep') return formataCEP(value)
    }

    return (
        <div className="flex flex-col items-center justify-center my-10">
            <h1 className="text-4xl">Formulário de cadastro</h1>
            <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-col items-start relative">
                    <label>CPF:</label>
                    <input {...register('cpf')} className="border border-solid border-zinc-900 px-4 py-2 rounded-md w-100" onChange={(e) => setValue('cpf', format('cpf', e.target.value))} />
                    {errors.cpf && <span className='text-xs text-red-600 absolute left-0 -bottom-4'>{errors.cpf.message}</span>}
                </div>
                <div className="flex flex-col items-start relative">
                    <label>Nome:</label>
                    <input {...register('nome')} className="border border-solid border-zinc-900 px-4 py-2 rounded-md w-100" />
                    {errors.nome && <span className='text-xs text-red-600 absolute left-0 -bottom-4'>{errors.nome.message}</span>}
                </div>
                <div className="flex flex-col items-start relative">
                    <label>CEP:</label>
                    <input {...register('cep')} className="border border-solid border-zinc-900 px-4 py-2 rounded-md w-100" onBlur={() => buscaCep()} onChange={(e) => setValue('cep', format('cep', e.target.value))} />
                    {errors.cep && <span className='text-xs text-red-600 absolute left-0 -bottom-4'>{errors.cep.message}</span>}
                </div>
                <div className="flex flex-col items-start relative">
                    <label>Rua:</label>
                    <input {...register('rua')} className="border border-solid border-zinc-900 px-4 py-2 rounded-md w-100" />
                    {errors.rua && <span className='text-xs text-red-600 absolute left-0 -bottom-4'>{errors.rua.message}</span>}
                </div>
                <div className="flex flex-col items-start relative">
                    <label>Número:</label>
                    <input {...register('numero')} className="border border-solid border-zinc-900 px-4 py-2 rounded-md w-100" />
                    {errors.numero && <span className='text-xs text-red-600 absolute left-0 -bottom-4'>{errors.numero.message}</span>}
                </div>
                <div className="flex flex-col items-start relative">
                    <label>Complemento:</label>
                    <input {...register('complemento')} className="border border-solid border-zinc-900 px-4 py-2 rounded-md w-100" />
                    {errors.complemento && <span className='text-xs text-red-600 absolute left-0 -bottom-4'>{errors.complemento.message}</span>}
                </div>
                <div className="flex flex-col items-start relative">
                    <label>Bairro:</label>
                    <input {...register('bairro')} className="border border-solid border-zinc-900 px-4 py-2 rounded-md w-100" />
                    {errors.bairro && <span className='text-xs text-red-600 absolute left-0 -bottom-4'>{errors.bairro.message}</span>}
                </div>
                <div className="flex flex-col items-start relative">
                    <label>Cidade:</label>
                    <input {...register('cidade')} className="border border-solid border-zinc-900 px-4 py-2 rounded-md w-100" />
                    {errors.cidade && <span className='text-xs text-red-600 absolute left-0 -bottom-4'>{errors.cidade.message}</span>}
                </div>
                <div className="flex flex-col items-start relative">
                    <label>Estado:</label>
                    <input {...register('estado')} className="border border-solid border-zinc-900 px-4 py-2 rounded-md w-100" />
                    {errors.estado && <span className='text-xs text-red-600 absolute left-0 -bottom-4'>{errors.estado.message}</span>}
                </div>

                <div className='flex justify-between mt-8'>
                    <button className='border border-solid hover:bg-zinc-900 hover:text-white text-black p-2 rounded-md w-32' onClick={() => reset()}>Resetar</button>
                    <button className='border border-solid bg-zinc-900 text-white hover:text-black hover:bg-white p-2 rounded-md w-32'>Enviar</button>
                </div>
            </form>
        </div>
    )
}