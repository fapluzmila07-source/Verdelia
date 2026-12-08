import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/information-page';
import { pageHead } from '@/lib/meta';

export const Route = createFileRoute('/filosofia')({ head: () => pageHead('Nuestra filosofía', 'Naturaleza, origen y cercanía: conoce la filosofía de VERDELIA.'), component: Philosophy });
function Philosophy() {
  return <InformationPage title="Nuestra filosofía" intro="Cuidamos la tierra. Compartimos lo que nos da."><h2>El valor de lo esencial</h2><p>VERDELIA nace de una forma consciente de mirar al campo: valorar el suelo, los ritmos de la naturaleza y a las personas que cultivan nuestros alimentos.</p><h2>Origen y cercanía</h2><p>Almendras, pistachos y aceite de oliva. Queremos acercarte estos productos con información clara sobre sus formatos, precios y disponibilidad, para que puedas elegir con tranquilidad.</p></InformationPage>;
}