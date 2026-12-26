import { Link, routes } from '@redwoodjs/router'
const links=[{label:'Home',to:routes.home},{label:'Stories',to:routes.stories},{label:'Features',to:routes.features},{label:'Pricing',to:routes.pricing}]
const Footer=()=> <footer className="footer"><div className="footer__inner"><Link className="footer__logo-link" to={routes.home()} aria-label="Photosnap home"><img className="footer__logo" src="/shared/desktop/logo.svg" alt="" /></Link><nav className="footer__nav" aria-label="Footer navigation"><ul>{links.map(link=><li key={link.label}><Link to={link.to()}>{link.label}</Link></li>)}</ul></nav><p>Photosnap is a platform for photographers and visual storytellers.</p></div></footer>
export default Footer
