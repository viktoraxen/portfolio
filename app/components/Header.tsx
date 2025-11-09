import Link from 'next/link'
import AnimatedButton from './AnimatedButton';
import AnimatedLink from './AnimatedLink';

const Header = () => (
  <header className='bg-card w-full p-4 border-b border-crust'>
    <nav className='container m-4 font-mono flex gap-8 justify-start items-end'>
      <AnimatedLink className="text-4xl" href="/" text="Viktor Axén" hoverScale={1.1} />
      <AnimatedLink href="/" text="Home" />
      <AnimatedLink href="/project" text="Projects" />
      <AnimatedLink href="/about" text="About" />
    </nav>
  </header>
)

export default Header;
