import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/information-page';
import { pageHead } from '@/lib/meta';

export const Route = createFileRoute('/cookies')({ head: () => pageHead('Cookies', 'Información sobre las preferencias de cookies de VERDELIA.'), component: Cookies });
function Cookies() {
  return <InformationPage title="Cookies" intro="Información sobre tus preferencias en esta web."><h2>Tu elección</h2><p>El aviso de privacidad guarda tu elección en la cookie verdelia_consent durante un máximo de un año, para no volver a mostrar el aviso en cada visita. Puedes eliminarla desde los ajustes de cookies de tu navegador.</p><h2>Funciones de la tienda</h2><p>El carrito y el acceso pueden necesitar almacenamiento técnico para su funcionamiento. El aviso de esta web no activa cookies de publicidad ni de análisis.</p><h2>Control desde tu navegador</h2><p>Puedes consultar, bloquear o eliminar cookies en los ajustes de tu navegador. Bloquear el almacenamiento necesario puede afectar al funcionamiento de algunas opciones de la tienda.</p><p className="pending-note">Antes de publicar la política definitiva, debe completarse la revisión del almacenamiento técnico y de las cookies utilizadas por los servicios de compra.</p></InformationPage>;
}