'use client';

import Link from 'next/link'
import AnimatedButton from './AnimatedButton';
import AnimatedLink from './AnimatedLink';
import { usePathname } from 'next/navigation';

const Header = () => {
  const pathname = usePathname();
  const links = [
    { href: '/', text: 'Viktor Axén' },
    { href: '/projects', text: 'Projects' },
    { href: '/about', text: 'About' },
  ]

  const animatedLinks = links.map((link) => {
    const active = pathname === link.href;

    return (<AnimatedLink
      key={link.href}
      href={link.href}
      text={link.text}
      hoverScale={active ? 1.1 : 1.3}
      className={active ? 'text-4xl text-accent' : ''}
    />)
  })

  return (<header className='bg-card w-full p-4 border-b border-crust font-mono'>
    <nav className='container my-4 flex gap-16 justify-center-safe items-end'>
      {animatedLinks}
    </nav>
  </header>)
}

export default Header;
