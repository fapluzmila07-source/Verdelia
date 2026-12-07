export const SHOP_DOMAIN = 'screenshot-perfect-cgyog-kehtqcqn.myshopify.com';
const TOKEN = 'd30f87094171e3899b8162ee21129b35';
export interface Variant { id:string; title:string; price:{amount:string;currencyCode:string}; availableForSale:boolean; selectedOptions:{name:string;value:string}[] }
export interface Product { id:string; title:string; handle:string; description:string; images:{nodes:{url:string;altText:string|null}[]}; variants:{nodes:Variant[]} }
export async function storefront<T>(query:string,variables:Record<string,unknown>={}):Promise<T>{
 const r=await fetch(`https://${SHOP_DOMAIN}/api/2026-10/graphql.json`,{method:'POST',headers:{'Content-Type':'application/json','X-Shopify-Storefront-Access-Token':TOKEN},body:JSON.stringify({query,variables})});
 if(!r.ok) throw new Error('No se ha podido conectar con la tienda. Inténtalo de nuevo.');
 const d=await r.json(); if(d.errors) throw new Error('La tienda no está disponible en este momento.'); return d.data as T;
}
export const productFields=`id title handle description images(first:10){nodes{url altText}} variants(first:20){nodes{id title availableForSale price{amount currencyCode} selectedOptions{name value}}}`;
export async function getProducts(){const d=await storefront<{products:{nodes:Product[]}}>(`query{products(first:30){nodes{${productFields}}}}`);return d.products.nodes;}
export const money=(amount:number|string)=>new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(Number(amount));
export function shipping(subtotalCents:number,zone:string){return zone==='peninsula'?(subtotalCents>4000?0:395):zone==='baleares'?595:895;}
