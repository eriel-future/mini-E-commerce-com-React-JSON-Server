import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cadastrarProduto } from '../services/api'

export default function ProductForm() {
  const navigate = useNavigate()

  const nameRef = useRef(null)
  const descriptionRef = useRef(null)
  const priceRef = useRef(null)
  const imageRef = useRef(null)

  const [form, setForm] = useState({
    nome: '',
    descricao: '',
    preco: '',
    imagem: '',
    estoque: 0,
  })

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  function validateForm() {
    const newErrors = {}

    if (!form.nome.trim()) newErrors.nome = 'O nome é obrigatório.'
    if (!form.descricao.trim()) newErrors.descricao = 'A descrição é obrigatória.'
    if (form.preco === '') newErrors.preco = 'O preço é obrigatório.'
    else if (Number.isNaN(Number(form.preco)) || Number(form.preco) < 0) {
      newErrors.preco = 'O preço precisa ser um número maior ou igual a zero.'
    }
    if (!form.imagem.trim()) newErrors.imagem = 'A URL da imagem é obrigatória.'

    setErrors(newErrors)

    if (newErrors.nome) nameRef.current.focus()
    else if (newErrors.descricao) descriptionRef.current.focus()
    else if (newErrors.preco) priceRef.current.focus()
    else if (newErrors.imagem) imageRef.current.focus()

    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!validateForm()) return

    try {
      setLoading(true)
      await cadastrarProduto({
        ...form,
        preco: Number(form.preco),
        estoque: 0,
      })
      navigate('/')
    } catch (err) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Cadastro de Produto</h1>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1" htmlFor="nome">Nome</label>
          <input
            ref={nameRef}
            id="nome"
            name="nome"
            value={form.nome}
            onChange={handleChange}
            className={`w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300 ${errors.nome ? 'border-red-500' : 'border-slate-300'}`}
            placeholder="Ex: Monitor Gamer"
          />
          {errors.nome && <p className="text-red-700 text-sm mt-1">{errors.nome}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1" htmlFor="descricao">Descrição</label>
          <textarea
            ref={descriptionRef}
            id="descricao"
            name="descricao"
            value={form.descricao}
            onChange={handleChange}
            className={`w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300 min-h-28 ${errors.descricao ? 'border-red-500' : 'border-slate-300'}`}
            placeholder="Descreva o produto"
          />
          {errors.descricao && <p className="text-red-700 text-sm mt-1">{errors.descricao}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1" htmlFor="preco">Preço</label>
          <input
            ref={priceRef}
            id="preco"
            name="preco"
            type="number"
            step="0.01"
            min="0"
            value={form.preco}
            onChange={handleChange}
            className={`w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300 ${errors.preco ? 'border-red-500' : 'border-slate-300'}`}
            placeholder="Ex: 199.90"
          />
          {errors.preco && <p className="text-red-700 text-sm mt-1">{errors.preco}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1" htmlFor="imagem">URL da imagem</label>
          <input
            ref={imageRef}
            id="imagem"
            name="imagem"
            value={form.imagem}
            onChange={handleChange}
            className={`w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300 ${errors.imagem ? 'border-red-500' : 'border-slate-300'}`}
            placeholder="https://exemplo.com/imagem.jpg"
          />
          {errors.imagem && <p className="text-red-700 text-sm mt-1">{errors.imagem}</p>}
        </div>

        <button
          disabled={loading}
          className="bg-blue-700 text-white px-5 py-3 rounded-lg hover:bg-blue-800 transition disabled:opacity-60"
        >
          {loading ? 'Salvando...' : 'Cadastrar Produto'}
        </button>
      </form>
    </main>
  )
}
