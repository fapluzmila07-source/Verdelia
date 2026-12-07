import {useState} from 'react';
import {Link} from '@tanstack/react-router';
import {ArrowRight,ChevronLeft,ChevronRight,Plus} from 'lucide-react';
import {type Product,money} from '@/lib/shopify';
import {useCart} from '@/stores/cart';
export function ProductCard({product,compact=false}:{product:Product;compact?:boolean}){const [selected,setSelected]=useState(0);const variant=product.variants.nodes[selected];const cart=useCart();const image=product.images.nodes[selected]??product.images.nodes[0];return <article className={`product-card ${compact?'compact':''}`}>
 <Link to="/producto/$handle" params={{handle:product.handle}} className="product-photo">{image&&<img src={image.url} alt={image.altText??product.title} width={350} height={700} loading="lazy"/>}<span className="product-category">DEL CAMPO A TU MESA</span></Link>
 <div className="product-info"><div className="product-title"><Link to="/producto/$handle" params={{handle:product.handle}}><h3>{product.title}</h3></Link><span>{money(variant?.price.amount??0)}</span></div><p>{product.description}</p>
 <div className="format-slider"><button aria-label={`Formato anterior de ${product.title}`} onClick={()=>setSelected((selected+product.variants.nodes.length-1)%product.variants.nodes.length)}><ChevronLeft size={14}/></button>{product.variants.nodes.map((v,i)=><button className={selected===i?'selected':''} key={v.id} onClick={()=>setSelected(i)}>{v.title}</button>)}<button aria-label={`Formato siguiente de ${product.title}`} onClick={()=>setSelected((selected+1)%product.variants.nodes.length)}><ChevronRight size={14}/></button></div>
 <button className="button add-button" disabled={cart.busy||!variant?.availableForSale} onClick={()=>variant&&cart.add(variant.id)}>{variant?.availableForSale?'Añadir al carrito':'Próximamente disponible'}<Plus size={16}/></button><Link className="product-details" to="/producto/$handle" params={{handle:product.handle}}>Ver producto <ArrowRight size={13}/></Link></div></article>;}
