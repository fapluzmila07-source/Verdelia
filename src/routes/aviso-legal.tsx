import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/information-page';
import { pageHead } from '@/lib/meta';

export const Route = createFileRoute('/aviso-legal')({ head: () => pageHead('Aviso legal', 'Datos identificativos y contacto de VERDALIA S.L.'), component: LegalNotice });
function LegalNotice() {
  return <InformationPage title="Aviso legal" intro="Información sobre el titular de esta web."><h2>Datos identificativos</h2><p>Titular: VERDALIA S.L.<br/>CIF: B42908236<br/>Domicilio: Calle del Trigo, 32, 28914 Leganés, Madrid.<br/>Correo: <a href="mailto:verdelia@verdelia.es">verdelia@verdelia.es</a>.</p><h2>Objeto de la web</h2><p>Esta web presenta VERDELIA y su catálogo de almendras, pistachos y aceite de oliva. La información de cada producto y las condiciones de compra deben consultarse antes de realizar un pedido.</p><p className="pending-note">Pendiente de revisión legal y de completar los datos registrales antes de publicar la versión definitiva de este aviso.</p></InformationPage>;
}