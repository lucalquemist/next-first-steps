'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

import style from './ActiveLink.module.css';

interface Props {
    path: string;
    text: string; /**para hacer que este parametro sea opcional se le agrega un signo de pregunta: text?: string*/
}

export const ActiveLink = ({ path, text }: Props) => {

    const pathName = usePathname();
    /*console.log(pathName);*/
    /*console.log(style['active-link']);*/

    return (
        <Link
            className={ `${ style.link } ${ (pathName === path) && style['active-link'] }` } /** se pone entre corchetes porque 
            al usar el punto y el signo de menos no se interpreta como texto sino como una operacion*/
            /*con el && lo que hacemos es preguntar si la condicion anterior se cumple y entonces agragamos los estilos*/
            href={ path }>
                { text }
        </Link>
    )
}
