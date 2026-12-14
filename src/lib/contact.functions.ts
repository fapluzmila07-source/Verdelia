import { createServerFn } from '@tanstack/react-start';
import { contactMessageSchema } from './contact';

export const submitContactMessage = createServerFn({ method: 'POST' })
  .inputValidator((data) => contactMessageSchema.parse(data))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { error } = await supabaseAdmin.from('contact_messages').insert({
      id,
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });

    if (error) {
      console.error('Contact message could not be stored:', error.message);
      return { ok: false as const };
    }

    if (data.trap) return { ok: true as const };

    const { notifyOwner } = await import('@lovable.dev/email-js');
    await notifyOwner(
      {
        subject: 'Nuevo mensaje desde el formulario de VERDELIA',
        text: `Nombre: ${data.name}\nCorreo: ${data.email}\nAsunto: ${data.subject}\n\n${data.message}`,
        replyTo: data.email,
      },
      { apiKey: process.env['LOVABLE_API_KEY'], idempotencyKey: `contact-${id}` },
    );

    return { ok: true as const };
  });
