import { Link } from 'react-router-dom';
import LegalLayout, { LEGAL, Section, UL } from './LegalLayout';

export default function Cookies() {
  return (
    <LegalLayout title="Política de Cookies" intro="Las cookies son pequeños archivos que un sitio guarda en tu navegador. Aquí te contamos cómo las usamos.">
      <Section title="1. Resumen">
        <p>
          {LEGAL.store} <b>no usa cookies de publicidad ni de seguimiento</b>. Para saber cómo se usa la tienda medimos visitas con Cuby Analytics, un servicio de
          terceros que funciona sin cookies. Por eso no mostramos un aviso de aceptación de cookies.
        </p>
      </Section>
      <Section title="2. Qué usamos">
        <UL>
          <li>
            <b>Cookies estrictamente necesarias:</b> si el sitio llegara a usarlas, sería solo para que funcione (por ejemplo, mantener tu sesión segura en el
            panel de administración). No requieren tu consentimiento.
          </li>
          <li>
            <b>Preferencias y sesión en tu navegador:</b> en lugar de cookies, usamos el almacenamiento del navegador. Lo explicamos en{' '}
            <Link to="/almacenamiento">Almacenamiento Local</Link>.
          </li>
        </UL>
      </Section>
      <Section title="3. Medición de visitas">
        <p>
          Cuby Analytics registra páginas visitadas (incluidas las búsquedas), de qué sitio llegaste, tipo de dispositivo, clics y acciones como agregar al
          bolsito o completar una reserva. No le enviamos tu nombre, teléfono, correo ni código de reserva. Más en la{' '}
          <a href="https://cuby.site/legal/privacidad" target="_blank" rel="noopener noreferrer">política de privacidad de Cuby</a>.
        </p>
      </Section>
      <Section title="4. Cookies de terceros">
        <p>
          Algunos contenidos, como mapas incrustados de los puntos de retiro, pueden cargarse desde otros servicios que aplican sus propias cookies y políticas.
          Si no quieres cargarlos, puedes bloquearlos desde tu navegador y seguir reservando con la dirección en texto.
        </p>
      </Section>
      <Section title="5. Cómo controlarlas">
        <p>Puedes ver, bloquear o borrar cookies desde la configuración de tu navegador:</p>
        <UL>
          <li>Chrome: Configuración → Privacidad y seguridad → Cookies.</li>
          <li>Firefox: Ajustes → Privacidad y seguridad.</li>
          <li>Safari: Ajustes → Privacidad.</li>
          <li>Edge: Configuración → Cookies y permisos del sitio.</li>
        </UL>
        <p>Bloquear las necesarias podría impedir que algunas partes del sitio funcionen.</p>
      </Section>
      <Section title="6. Contacto">
        <p>
          Dudas: <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>. Más sobre tus datos en <Link to="/politica-de-datos">Uso de Datos</Link>.
        </p>
      </Section>
    </LegalLayout>
  );
}
