import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/information-page';
import { pageHead } from '@/lib/meta';

export const Route = createFileRoute('/cubierta-vegetal')({ head: () => pageHead('Cubierta vegetal', 'Qué es la cubierta vegetal y cómo contribuye a proteger el suelo agrícola.'), component: VegetationCover });
function VegetationCover() {
  return <InformationPage title="Cubierta vegetal" intro="Una protección natural para la tierra."><h2>Un suelo acompañado</h2><p>La cubierta vegetal es la vegetación que se mantiene entre los cultivos. Puede ayudar a reducir la erosión, aportar materia orgánica y ofrecer refugio a distintos organismos.</p><h2>Un equilibrio que hay que cuidar</h2><p>Su manejo depende de la lluvia, del tipo de suelo y de las necesidades del cultivo. En zonas secas es especialmente importante gestionar la competencia por el agua y elegir el momento adecuado para la siega.</p></InformationPage>;
}