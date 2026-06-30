import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Header() {
  const { cartItems } = useCart()
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantidade, 0)

  const linkClass = ({ isActive }) =>
    isActive
      ? 'text-blue-700 font-semibold'
      : 'text-slate-700 hover:text-blue-700'

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-700">
          Mini E-commerce
        </Link>

        <nav className="flex items-center gap-4">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/cadastro" className={linkClass}>Cadastrar Produto</NavLink>
          <NavLink to="/carrinho" className={linkClass}>
            Carrinho ({totalItems})
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
