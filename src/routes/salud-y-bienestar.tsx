import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/information-page';
import { pageHead } from '@/lib/meta';

export const Route = createFileRoute('/salud-y-bienestar')({ head: () => pageHead('Salud y bienestar', 'Almendras, pistachos y aceite de oliva en una alimentación variada y equilibrada.'), component: Wellbeing });
function Wellbeing() {
  return <InformationPage title="Salud y bienestar" intro="Disfrutar de lo sencillo, con equilibrio."><h2>Variedad en tu mesa</h2><p>Los frutos secos y el aceite de oliva pueden formar parte de una alimentación variada. Las cantidades y la elección de alimentos deben adaptarse a las necesidades de cada persona.</p><h2>Elige con información</h2><p>Consulta siempre la etiqueta y la información de ingredientes y alérgenos antes de consumir un producto. Las almendras y los pistachos son frutos de cáscara y pueden causar reacciones alérgicas.</p><p>Este contenido es informativo: no ofrece consejos médicos ni atribuye propiedades medicinales a nuestros productos. Si tienes dudas sobre tu alimentación, consulta con un profesional sanitario.</p></InformationPage>;
}