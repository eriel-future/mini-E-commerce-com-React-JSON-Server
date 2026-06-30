const API_URL = 'http://localhost:3001/produtos'

export async function buscarProdutos() {
  const resposta = await fetch(API_URL)
  if (!resposta.ok) throw new Error('Erro ao buscar produtos')
  return resposta.json()
}

export async function buscarProdutoPorId(id) {
  const resposta = await fetch(`${API_URL}/${id}`)
  if (!resposta.ok) throw new Error('Produto não encontrado')
  return resposta.json()
}

export async function cadastrarProduto(produto) {
  const resposta = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  })
  if (!resposta.ok) throw new Error('Erro ao cadastrar produto')
  return resposta.json()
}

export async function deletarProduto(id) {
  const resposta = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  })
  if (!resposta.ok) throw new Error('Erro ao deletar produto')
}
