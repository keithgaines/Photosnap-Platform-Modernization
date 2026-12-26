import { useState } from 'react'
import { Link, routes } from '@redwoodjs/router'
const links = [{label:'Home', to:routes.home}, {label:'Stories',to:routes.stories}, {label:'Features',to:routes.features}, {label:'Pricing',to:routes.pricing}]
const Header = () => {
 const [open,setOpen]=useState(false)
 return <header className="site-header"><nav className="site-nav" aria-label="Primary navigation">
 <Link to={routes.home()} className="site-nav__logo-link" aria-label="Photosnap home"><img src="/shared/desktop/logo.svg" alt="" className="site-nav__logo" /></Link>
 <button className="site-nav__toggle" type="button" aria-controls="primary-navigation" aria-expanded={open} aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(!open)} onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}><span className="site-nav__toggle-line" /></button>
 <div className={`site-nav__menu ${open?'is-open':''}`} id="primary-navigation" onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}><ul className="site-nav__links">{links.map(link=><li key={link.label}><Link className="site-nav__link" to={link.to()} onClick={()=>setOpen(false)}>{link.label}</Link></li>)}</ul><Link to={routes.pricing()} className="site-nav__cta" onClick={()=>setOpen(false)}>View plans</Link></div></nav></header>
}
export default Header
