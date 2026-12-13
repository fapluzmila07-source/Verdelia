import {createFileRoute} from '@tanstack/react-router';
import {queryOptions,useSuspenseQuery} from '@tanstack/react-query';
import {getProducts} from '@/lib/catalog';
import {pageHead} from '@/lib/meta';
import {ProductCard} from '@/components/product-card';
const options=queryOptions({queryKey:['products'],queryFn:getProducts,staleTime:30000});
export const Route=createFileRoute('/productos')({head:()=>pageHead('Nuestros productos','Descubre almendras, pistachos y aceite de oliva VERDELIA. Selecciona tu formato y disfruta del campo en tu despensa.'),loader:({context})=>context.queryClient.ensureQueryData(options),errorComponent:()=> <p className="page-content">No se ha podido cargar el catálogo. Actualiza la página para volver a intentarlo.</p>,notFoundComponent:()=> <p>Producto no encontrado.</p>,component:Products});
function Products(){const {data}=useSuspenseQuery(options);return <main className="page-content"><span className="eyebrow">DEL CAMPO A TU MESA</span><h1>Nuestros productos.</h1><p>Elige tu formato y pulsa «Añadir al carrito» para revisar tu selección. Al finalizar, podrás enviarnos el pedido para confirmar disponibilidad, envío y pago.</p><div className="product-grid">{data.map(p=><ProductCard key={p.id} product={p}/>)}</div>{data.length===0&&<p>No hay productos disponibles en este momento.</p>}</main>;}
