import Link from "next/link";
import { HomeIcon } from "@primer/octicons-react";
import { ActiveLink } from "../active-link/ActiveLink";

const navItems = [
  { path: '/about', text: 'About' },
  { path: '/contact', text: 'Contact' },
  { path: '/pricing', text: 'Pricing' },
]

export const Navbar = () => {

    console.log('Navbar creado');

  return (
    <nav className="flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded">
        
        <Link href={'/'} className="flex items-center">
        <HomeIcon className="mr-2"/>
          <span>Home</span>
        </Link>

        <div className="flex flex-1"></div>

        {
          navItems.map( navItem => (
            /*<Link key={ navItem.path } className="mr-2" href={ navItem.path }>{ navItem.text }</Link>*/
            <ActiveLink key={ navItem.path } { ...navItem } /> /*acá en lugar de pasar ambos parámetros requeridos por la interface (path y text) lo que hacemos es 
            usar el spread operator en el navitem y la verificacion de los argumentos se realiza de forma automatica*/
          ))
        }

        {/**<Link className="mr-2 ml-2" href="/about">About</Link>**/}
    </nav>
  )
}
