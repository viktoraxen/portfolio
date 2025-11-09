import Link from 'next/link'

const Header = () => (
  <header className='bg-card w-full shadow-md p-4'>
    <nav className='container mx-auto font-mono flex gap-8 justify-start items-end'>
      <Link href="/" className="text-4xl hover:text-blue-600">
        Viktor Axén
      </Link>
      <Link href="/" className='hover:text-blue-500'>
        Home
      </Link>
      <Link href="/projects" className='hover:text-blue-500'>
        Projects
      </Link>
      <Link href="/about" className='hover:text-blue-500'>
        About
      </Link>
    </nav>
  </header>
)

export default Header;
