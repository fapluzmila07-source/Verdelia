import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/information-page';
import { pageHead } from '@/lib/meta';

export const Route = createFileRoute('/contacto')({ head: () => pageHead('Contacto', 'Contacta con VERDELIA para consultar productos, pedidos y envíos.'), component: Contact });
function Contact() {
  return <InformationPage title="Hablemos" intro="Estamos al otro lado."><h2>Escríbenos</h2><p>Para dudas sobre productos, formatos, disponibilidad o pedidos, contacta con nosotros por correo electrónico.</p><p><a className="text-link" href="mailto:verdelia@verdelia.es">verdelia@verdelia.es ↗</a></p><h2>VERDELIA S.L.</h2><p>CIF: B80984040<br/>Calle del Trigo, 32, 28914 Leganés, Madrid.</p></InformationPage>;
}