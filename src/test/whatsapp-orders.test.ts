import {describe,it,expect} from 'vitest';
import {products,whatsappOrderHref} from '@/lib/catalog';
describe('WhatsApp orders',()=>{
 it('sends the selected almond format and its existing price to the owner number',()=>{const product=products.find(p=>p.title==='Almendras');const variant=product?.variants.nodes.find(v=>v.title==='500 g');expect(variant).toBeDefined();const url=new URL(whatsappOrderHref('Almendras',variant));expect(url.origin+url.pathname).toBe('https://wa.me/34670391287');expect(url.searchParams.get('text')).toContain('Almendras 500 g (5,00');});
 it('uses the chosen pistachio format rather than the first variant',()=>{const variant=products.find(p=>p.title==='Pistachos')?.variants.nodes.find(v=>v.title==='1 kg');expect(variant).toBeDefined();expect(new URL(whatsappOrderHref('Pistachos',variant)).searchParams.get('text')).toContain('Pistachos 1 kg (14,00');});
});
