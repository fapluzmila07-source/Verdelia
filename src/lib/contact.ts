import { z } from 'zod';

export const contactMessageSchema = z.object({
  name: z.string().trim().min(1, 'Escribe tu nombre.').max(100, 'El nombre no puede superar los 100 caracteres.'),
  email: z.string().trim().email('Escribe un correo electrónico válido.').max(255, 'El correo no puede superar los 255 caracteres.'),
  subject: z.string().trim().min(1, 'Escribe el asunto.').max(150, 'El asunto no puede superar los 150 caracteres.'),
  message: z.string().trim().min(1, 'Escribe tu mensaje.').max(2000, 'El mensaje no puede superar los 2000 caracteres.'),
  trap: z.string().max(200).optional().default(''),
});

export type ContactMessageInput = z.input<typeof contactMessageSchema>;
