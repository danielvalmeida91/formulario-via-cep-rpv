import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

const RULES = z.object({
    cpf: z.string().length(11, 'CPF deve conter 11 caracteres.'),
    // nome: z.string().min(1, 'Campo obrigatório.'),
    cep: z.string().min(8, 'Mínimo 8 caracteres.'),
    // rua: z.string().min(1, 'Campo obrigatório.'),
    // numero: z.string().min(1, 'Campo obrigatório.'),
    // complemento: z.string().optional(),
    // bairro: z.string().min(1, 'Campo obrigatório.'),
    // cidade: z.string().min(1, 'Campo obrigatório.'),
    // estado: z.string().min(1, 'Campo obrigatório.')
})

type TypeForm = z.infer<typeof RULES>

export function Cadastro() {

    const {
        handleSubmit,
        formState: { errors },
        register,
        reset,
        watch
    } = useForm<TypeForm>({
        resolver: zodResolver(RULES)
    })

    function onSubmit(formData: TypeForm) {
        console.log('Form Data: ', formData)
    }

    async function buscaCep() {
        const formCep = watch('cep')
        if (formCep.length !== 8) return;

        // URL viacep https://viacep.com.br/ws/36770271/json/
        const response = await fetch(`https://viacep.com.br/ws/${formCep}/json`)
        const dadosResponse = await response.json()
        console.log('CEP', dadosResponse)
    }
    return (
        <div className="flex flex-col items-center justify-center my-10">
            <h1 className="text-4xl">Formulário de cadastro</h1>
            <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-col items-start relative">
                    <label>CPF:</label>
                    <input {...register('cpf')} className="border border-solid border-zinc-900 px-4 py-2 rounded-md" />
                    {errors.cpf && <span className='text-xs text-red-600 absolute left-0 -bottom-4'>{errors.cpf.message}</span>}
                </div>
                <div className="flex flex-col items-start relative">
                    <label>CEP:</label>
                    <input {...register('cep')} className="border border-solid border-zinc-900 px-4 py-2 rounded-md" onBlur={() => buscaCep()} />
                    {errors.cep && <span className='text-xs text-red-600 absolute left-0 -bottom-4'>{errors.cep.message}</span>}
                </div>

                <div className='flex justify-between mt-8'>
                    <button className='border border-solid hover:bg-zinc-900 hover:text-white text-black p-2 rounded-md' onClick={() => reset()}>Resetar</button>
                    <button className='border border-solid bg-zinc-900 text-white hover:text-black hover:bg-white p-2 rounded-md'>Enviar</button>
                </div>
            </form>
        </div>
    )
}