import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/information-page';
import { pageHead } from '@/lib/meta';

export const Route = createFileRoute('/envios')({ head: () => pageHead('Envíos y entregas', 'Consulta las tarifas de envío de VERDELIA para Península, Baleares, Canarias, Ceuta y Melilla.'), component: Shipping });
function Shipping() {
  return <InformationPage title="Envíos y entregas" intro="El campo, más cerca de tu casa."><h2>Tarifas por destino</h2><ul><li>Península: 3,95 €. Envío gratuito en pedidos superiores a 40 €; un pedido de exactamente 40 € no tiene envío gratuito.</li><li>Baleares: 5,95 €.</li><li>Canarias, Ceuta y Melilla: 8,95 €.</li></ul><p>Las tarifas de envío incluyen 1 € de gestión, sin recargo adicional. Si el envío es gratuito, no se cobra gestión.</p><h2>Plazos</h2><p>En Península, la entrega prevista es de 2–4 días laborables. Para el resto de destinos, consulta el plazo con nosotros antes de comprar.</p><h2>¿Necesitas ayuda con tu entrega?</h2><p>Escríbenos a <a href="mailto:verdelia@verdelia.es">verdelia@verdelia.es</a> e indica la referencia del pedido, si ya la tienes.</p></InformationPage>;
}