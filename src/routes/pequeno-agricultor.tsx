import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/information-page';
import { pageHead } from '@/lib/meta';

export const Route = createFileRoute('/pequeno-agricultor')({ head: () => pageHead('El pequeño agricultor', 'El valor de las personas y del trabajo que hay detrás de los alimentos.'), component: SmallFarmer });
function SmallFarmer() {
  return <InformationPage title="El pequeño agricultor" intro="Personas, no solo productos."><h2>El trabajo que merece ser reconocido</h2><p>Detrás de cada cosecha hay tiempo, conocimiento y decisiones que dependen del clima y de la tierra. Valorar al pequeño agricultor es reconocer ese trabajo cotidiano.</p><h2>Una compra con más cercanía</h2><p>Conocer el origen de lo que consumimos nos ayuda a apreciar el campo y a elegir de manera consciente. La cercanía y la transparencia forman parte de la filosofía de VERDELIA.</p></InformationPage>;
}