import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/information-page';
import { pageHead } from '@/lib/meta';

export const Route = createFileRoute('/agricultura-regenerativa')({ head: () => pageHead('Agricultura regenerativa', 'Descubre el papel del suelo y la biodiversidad en la agricultura regenerativa.'), component: RegenerativeAgriculture });
function RegenerativeAgriculture() {
  return <InformationPage title="Agricultura regenerativa" intro="Todo empieza bajo nuestros pies."><h2>La salud del suelo, en el centro</h2><p>La agricultura regenerativa reúne prácticas orientadas a conservar y mejorar el suelo. La materia orgánica, la diversidad de cultivos y la protección frente a la erosión son parte de esta mirada a largo plazo.</p><h2>Respetar los ritmos del campo</h2><p>Cada terreno necesita un manejo adaptado a su clima y condiciones. Favorecer la biodiversidad y observar la evolución del suelo ayuda a tomar decisiones más cuidadosas.</p><p>Esta información describe un enfoque agrícola general; no constituye una certificación de nuestros productos.</p></InformationPage>;
}