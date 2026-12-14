import { useState, type FormEvent } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { contactMessageSchema } from '@/lib/contact';
import { submitContactMessage } from '@/lib/contact.functions';
import { pageHead } from '@/lib/meta';

export const Route = createFileRoute('/contacto')({
  head: () => pageHead('Contacto', 'Envía tu consulta a VERDELIA mediante el formulario de contacto.'),
  component: Contact,
});

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [trap, setTrap] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const submit = useServerFn(submitContactMessage);
  const mutation = useMutation({ mutationFn: submit });

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    setError('');
    setSent(false);

    const parsed = contactMessageSchema.safeParse({ name, email, subject, message, trap });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Revisa los datos del formulario.');
      return;
    }

    try {
      const result = await mutation.mutateAsync({ data: parsed.data });
      if (!result.ok) {
        setError('No se ha podido enviar el mensaje. Inténtalo de nuevo.');
        return;
      }
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setTrap('');
      setSent(true);
    } catch {
      setError('No se ha podido enviar el mensaje. Revisa los datos e inténtalo de nuevo.');
    }
  }

  return (
    <main className="page-content">
      <span className="eyebrow">VERDELIA · ESTAMOS PARA AYUDARTE</span>
      <h1>Contacto</h1>
      <p>Si tienes alguna duda o quieres contarnos algo, completa este formulario.</p>
      <form className="form-grid contact-form" onSubmit={sendMessage} noValidate>
        <label>
          Nombre
          <input name="name" autoComplete="name" required maxLength={100} value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          Correo electrónico
          <input name="email" type="email" inputMode="email" autoComplete="email" required maxLength={255} value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          Asunto
          <input name="subject" required maxLength={150} value={subject} onChange={(event) => setSubject(event.target.value)} />
        </label>
        <label>
          Mensaje
          <textarea name="message" required maxLength={2000} value={message} onChange={(event) => setMessage(event.target.value)} />
        </label>
        <div className="form-trap" aria-hidden="true">
          <label>
            No rellenes este campo
            <input name="company-site" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
          </label>
        </div>
        <p className="form-privacy">Usaremos tus datos únicamente para atender tu consulta. Consulta nuestra <Link to="/privacidad" className="inline-link">política de privacidad</Link>.</p>
        <button className="button" type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Enviando…' : 'Enviar mensaje'}
        </button>
        {sent && <p role="status" className="success-message">Tu mensaje se ha enviado correctamente.</p>}
        {error && <p role="alert" className="error-message">{error}</p>}
      </form>
    </main>
  );
}
