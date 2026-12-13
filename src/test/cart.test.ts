import {describe,it,expect} from 'vitest';
import {products} from '@/lib/catalog';
import {addCartItem,cartLines,cartTotals,cartWhatsappHref} from '@/lib/cart';
const almonds=products.find(p=>p.handle==='almendras')!;
const small=almonds.variants.nodes.find(v=>v.title==='400 g')!;
const large=almonds.variants.nodes.find(v=>v.title==='500 g')!;
describe('manual order cart',()=>{
 it('keeps the chosen 500 g format at 5 euros',()=>{const items=addCartItem([],almonds.id,large.id);expect(cartLines(items)[0]?.variant.title).toBe('500 g');expect(cartTotals(items,'peninsula')).toEqual({subtotal:500,delivery:395,total:895});});
 it('combines identical formats and keeps different formats separate',()=>{let items=addCartItem([],almonds.id,large.id);items=addCartItem(items,almonds.id,large.id);items=addCartItem(items,almonds.id,small.id);expect(items.map(i=>i.quantity)).toEqual([2,1]);expect(cartTotals(items,'peninsula').subtotal).toBe(1400);});
 it('sends the whole cart with quantities to the owner WhatsApp',()=>{const items=[{productId:almonds.id,variantId:large.id,quantity:2},{productId:almonds.id,variantId:small.id,quantity:1}];const url=new URL(cartWhatsappHref(items,'peninsula','Península')!);expect(url.origin+url.pathname).toBe('https://wa.me/34670391287');expect(url.searchParams.get('text')).toContain('2 × Almendras 500 g');expect(url.searchParams.get('text')).toContain('1 × Almendras 400 g');expect(url.searchParams.get('text')).toContain('17,95');});
 it('does not create an order for an empty cart',()=>{expect(cartWhatsappHref([],'peninsula','Península')).toBeNull();expect(cartTotals([],'peninsula').total).toBe(0);});
 it('only grants free peninsula delivery above 40 euros',()=>{expect(cartTotals([{productId:almonds.id,variantId:large.id,quantity:8}],'peninsula').delivery).toBe(395);expect(cartTotals([{productId:almonds.id,variantId:large.id,quantity:9}],'peninsula').delivery).toBe(0);});
});