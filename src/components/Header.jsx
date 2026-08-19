const NAV = ['Sabores', 'Sobre', 'Onde Encontrar', 'Blog', 'Contato']

export default function Header({ color }) {
  return (
    <header
      className="relative z-30 flex w-full items-center justify-between px-6 py-6 transition-colors duration-500 sm:px-10 lg:px-16"
      style={{ color }}
    >
      <span className="font-display text-2xl font-bold sm:text-3xl">Quintessência</span>

      <nav className="hidden items-center gap-9 text-[15px] font-medium lg:flex">
        {NAV.map((item) => (
          <a
            key={item}
            href="#"
            className="opacity-80 transition-opacity hover:opacity-100"
            onClick={(e) => e.preventDefault()}
          >
            {item}
          </a>
        ))}
      </nav>

      <div className="hidden items-center gap-3 text-[15px] font-medium md:flex">
        <a href="#" onClick={(e) => e.preventDefault()}>
          Carrinho
        </a>
        <span className="opacity-50">|</span>
        <a href="#" onClick={(e) => e.preventDefault()}>
          Entrar
        </a>
      </div>
    </header>
  )
}
