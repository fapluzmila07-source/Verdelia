import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/information-page';
import { pageHead } from '@/lib/meta';

export const Route = createFileRoute('/contacto')({ head: () => pageHead('Contacto', 'Contacta con VERDELIA para consultar productos, pedidos y envíos.'), component: Contact });
function Contact() {
  return <InformationPage title="Hablemos" intro="Estamos al otro lado."><h2>Pedidos por WhatsApp</h2><p>Para comprar, escríbenos por <a className="text-link" href="https://wa.me/34670391287" target="_blank" rel="noopener noreferrer">WhatsApp al 670 391 287</a>. Indícanos el producto, formato y cantidad; confirmaremos disponibilidad, importe total, envío y forma de pago. No necesitas una cuenta ni pagar en la web. También puedes llamarnos al 670 391 287.</p><h2>Escríbenos</h2><p>Para dudas sobre productos, formatos, disponibilidad o pedidos, contacta con nosotros por correo electrónico.</p><p><a className="text-link" href="mailto:verdelia@verdelia.es">verdelia@verdelia.es ↗</a></p><h2>VERDALIA S.L.</h2><p>CIF: B42908236<br/>Calle del Trigo, 32, 28914 Leganés, Madrid.</p></InformationPage>;
}