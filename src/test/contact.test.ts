import { describe, expect, it } from 'vitest';
import { contactMessageSchema } from '@/lib/contact';

const validMessage = {
  name: ' Ana ',
  email: 'ana@example.com',
  subject: ' Consulta ',
  message: ' Quisiera más información. ',
};

describe('Contact form validation', () => {
  it('trims the message fields before storing them', () => {
    expect(contactMessageSchema.parse(validMessage)).toEqual({
      name: 'Ana',
      email: 'ana@example.com',
      subject: 'Consulta',
      message: 'Quisiera más información.',
      trap: '',
    });
  });

  it('rejects an invalid email address', () => {
    expect(contactMessageSchema.safeParse({ ...validMessage, email: 'no-es-un-correo' }).success).toBe(false);
  });

  it('requires a message with visible content', () => {
    expect(contactMessageSchema.safeParse({ ...validMessage, message: '   ' }).success).toBe(false);
  });

  it('limits messages to 2000 characters', () => {
    expect(contactMessageSchema.safeParse({ ...validMessage, message: 'a'.repeat(2001) }).success).toBe(false);
  });
});
