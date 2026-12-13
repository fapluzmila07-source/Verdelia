import {products,money,shipping,whatsappHref} from './catalog';

export interface CartItem {productId:string;variantId:string;quantity:number}
export function addCartItem(items:CartItem[],productId:string,variantId:string):CartItem[]{
 const existing=items.find(item=>item.variantId===variantId);
 return existing?items.map(item=>item.variantId===variantId?{...item,quantity:item.quantity+1}:item):[...items,{productId,variantId,quantity:1}];
}
export function cartLines(items:CartItem[]){return items.flatMap(item=>{
 const product=products.find(p=>p.id===item.productId);
 const variant=product?.variants.nodes.find(v=>v.id===item.variantId);
 return product&&variant&&item.quantity>0?[{...item,product,variant,lineCents:Math.round(Number(variant.price.amount)*100)*item.quantity}]:[];
});}
export function cartTotals(items:CartItem[],zone:string){const subtotal=cartLines(items).reduce((sum,item)=>sum+item.lineCents,0);const delivery=subtotal>0?shipping(subtotal,zone):0;return {subtotal,delivery,total:subtotal+delivery};}
export function cartWhatsappHref(items:CartItem[],zone:string,zoneLabel:string){
 const lines=cartLines(items);if(!lines.length)return null;
 const totals=cartTotals(items,zone);
 const text=`Hola VERDELIA, me gustaría hacer este pedido:\n${lines.map(item=>`• ${item.quantity} × ${item.product.title} ${item.variant.title} (${money(item.variant.price.amount)} por unidad): ${money(item.lineCents/100)}`).join('\n')}\nSubtotal: ${money(totals.subtotal/100)}\nEnvío a ${zoneLabel}: ${money(totals.delivery/100)} (gestión incluida)\nTotal estimado: ${money(totals.total/100)}\n¿Podéis confirmar disponibilidad, envío, importe total y forma de pago?`;
 return `${whatsappHref}?text=${encodeURIComponent(text)}`;
}