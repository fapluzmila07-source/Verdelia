import {useEffect,useState} from 'react';
import {Link,useLocation} from '@tanstack/react-router';
import {Menu,X,Leaf,MessageCircle,ShoppingBag} from 'lucide-react';
import logo from '@/assets/verdelia-logo.png.asset.json';
import {whatsappHref,phoneLabel} from '@/lib/catalog';
import {useShoppingCart} from './shopping-cart';
const navigation=[['Inicio','/'],['Nuestra filosofía','/filosofia'],['Agricultura regenerativa','/agricultura-regenerativa'],['Cubierta vegetal','/cubierta-vegetal'],['Salud y bienestar','/salud-y-bienestar'],['Productos','/productos'],['Contacto','/contacto']] as const;
export function SiteHeader(){
 const {items}=useShoppingCart();const count=items.reduce((sum,item)=>sum+item.quantity,0);const [open,setOpen]=useState(false);const [ready,setReady]=useState(false);const location=useLocation();
 useEffect(()=>{setOpen(false);},[location.pathname]);
 useEffect(()=>{document.cookie='verdelia_cart=; Path=/; Max-Age=0';setReady(true);},[]);
 return <><div className="announcement"><Leaf size={12}/><span>De nuestra tierra a tu mesa</span><span className="announcement-divider">·</span><span>Pedidos por WhatsApp: {phoneLabel}</span></div><header className="site-header"><Link to="/" aria-label="VERDELIA — Inicio" className="brand"><img src={logo.url} alt="verdelia" width={550} height={226}/></Link><nav aria-label="Navegación principal" className={open?'navigation open':'navigation'}>{navigation.map(([name,to])=><Link key={to} to={to} className={location.pathname===to?'active':''}>{name}</Link>)}</nav><Link to="/carrito" className="cart-link" aria-label={`Carrito, ${count} productos`}><ShoppingBag size={19}/>Carrito<span>{count}</span></Link><a className="header-phone" href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp"><MessageCircle size={19}/></a><button className="mobile-menu" aria-label={open?'Cerrar menú':'Abrir menú'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></header>{ready&&<span className="sr-only" data-testid="app-ready">Web preparada</span>}</>;
}
export function SiteFooter(){return <footer className="site-footer simple-footer"><nav aria-label="Enlaces del pie de página"><Link to="/privacidad">Privacidad</Link><Link to="/acceso-usuarios">Acceso usuarios</Link><Link to="/contacto">Contacto</Link></nav></footer>;}
