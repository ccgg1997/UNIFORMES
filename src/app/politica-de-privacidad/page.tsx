import type { Metadata } from "next";

import { CookiePreferencesButton } from "@/components/consent-manager";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { formatLegalDate, LEGAL_PATHS, MERCHANT, SIC_URL, show } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Política de tratamiento de datos y cookies",
  description:
    "Cómo Manantial de Moda trata los datos personales de clientes y visitantes, qué cookies usa el sitio y cómo ejercer tus derechos (Ley 1581 de 2012).",
  path: LEGAL_PATHS.privacy,
});

const SECTIONS: [string, string][] = [
  ["responsable", "Responsable del tratamiento"],
  ["datos-y-finalidades", "Datos que tratamos y para qué"],
  ["autorizacion", "Autorización"],
  ["menores", "Datos de niños, niñas y adolescentes"],
  ["sensibles", "Datos sensibles"],
  ["derechos", "Tus derechos"],
  ["atencion", "Quién atiende tus solicitudes"],
  ["procedimiento", "Cómo ejercer tus derechos"],
  ["encargados", "Proveedores y datos fuera de Colombia"],
  ["cookies", "Cookies y tecnologías similares"],
  ["seguridad", "Seguridad y conservación"],
  ["vigencia", "Cambios y vigencia"],
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Política de tratamiento de datos personales y cookies"
      sections={SECTIONS}
      intro={
        <>
          <p>
            En {MERCHANT.tradeName} tratamos tus datos personales conforme a la
            Ley 1581 de 2012 y el Decreto 1377 de 2013 (compilado en el Decreto
            1074 de 2015). Aquí explicamos qué datos usamos, para qué, con quién
            los compartimos y cómo puedes conocerlos, actualizarlos, corregirlos
            o pedir que los borremos.
          </p>
          <p>
            <strong>Aviso de privacidad (resumen).</strong> {MERCHANT.tradeName}{" "}
            usa los datos que nos das por WhatsApp para atender tu pedido y tus
            solicitudes, y, solo si aceptas las cookies, datos de navegación
            para medir visitas y anuncios. Tienes derecho a conocer, actualizar,
            rectificar y suprimir tus datos y a revocar tu autorización. Esta
            página es la política completa.
          </p>
        </>
      }
    >
      <LegalSection id="responsable" title="1. Responsable del tratamiento">
        <ul>
          <li>Nombre comercial: {MERCHANT.tradeName}</li>
          <li>Titular o razón social: {show(MERCHANT.legalName)}</li>
          <li>NIT o cédula: {show(MERCHANT.taxId)}</li>
          <li>
            Domicilio y dirección: {MERCHANT.address}, {MERCHANT.city}
          </li>
          <li>Teléfono y WhatsApp: {MERCHANT.phone}</li>
          <li>Correo: {show(MERCHANT.email)}</li>
        </ul>
      </LegalSection>

      <LegalSection id="datos-y-finalidades" title="2. Datos que tratamos y para qué">
        <p>
          El sitio no tiene formularios de registro ni pagos en línea. Tratamos
          datos en estos casos:
        </p>
        <ul>
          <li>
            <strong>Pedidos y consultas por WhatsApp.</strong> Nombre, número
            de celular, las prendas, tallas y colegio que nos indiques y, si hay
            entrega, la dirección. Los usamos para responder, confirmar precio y
            disponibilidad, separar y entregar el pedido, facturar y atender
            garantías y cambios.
          </li>
          <li>
            <strong>Peticiones, quejas y reclamos.</strong> Los datos que
            escribas en la solicitud, para darle trámite y respuesta y dejar
            constancia del radicado.
          </li>
          <li>
            <strong>Navegación (solo si aceptas las cookies).</strong>{" "}
            Identificadores de cookies, páginas visitadas, dispositivo y
            ubicación aproximada, para medir el uso del sitio, saber qué
            anuncios de Google trajeron visitas y mostrar anuncios de nuestra
            tienda a quienes ya nos visitaron (remarketing).
          </li>
          <li>
            <strong>Mensajes comerciales.</strong> Solo si nos autorizas por
            separado: novedades de temporada escolar por WhatsApp, en los
            horarios de la Ley 2300 de 2023 (lunes a viernes de 7:00 a. m. a
            7:00 p. m. y sábados de 8:00 a. m. a 3:00 p. m.). Puedes pedir que
            no te escribamos más en cualquier momento.
          </li>
        </ul>
        <p>
          No vendemos ni alquilamos tus datos, y no los usamos para fines
          distintos de los aquí informados.
        </p>
      </LegalSection>

      <LegalSection id="autorizacion" title="3. Autorización">
        <p>
          Tratamos tus datos con tu autorización previa, expresa e informada
          (Ley 1581, art. 9). La obtenemos y guardamos su prueba así:
        </p>
        <ul>
          <li>
            Los mensajes que el sitio prepara para WhatsApp incluyen la frase
            «Autorizo el tratamiento de mis datos personales» con el enlace a
            esta política; al enviarlo nos das tu autorización y queda
            constancia en la conversación.
          </li>
          <li>
            Las cookies de medición y publicidad solo se activan si pulsas
            «Aceptar» en el aviso de cookies.
          </li>
          <li>
            En el formulario de PQR marcas la casilla de autorización antes de
            enviar tu solicitud.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="menores" title="4. Datos de niños, niñas y adolescentes">
        <p>
          Vendemos uniformes escolares, pero quien compra es el padre, la madre
          o el acudiente. Del estudiante solo tratamos lo indispensable para el
          pedido (colegio, talla y, si fuera necesario, el curso), con la
          autorización de su representante legal y respetando su interés
          superior (Ley 1581, art. 7; Decreto 1074 de 2015, art. 2.2.2.25.2.9).
          No pedimos documentos ni fotos de los estudiantes, ni dirigimos
          publicidad a menores de edad.
        </p>
      </LegalSection>

      <LegalSection id="sensibles" title="5. Datos sensibles">
        <p>
          No pedimos datos sensibles (salud, origen étnico, creencias, datos
          biométricos ni similares). Si alguna vez fueran necesarios, responder
          sería facultativo y ninguna compra dependería de ello.
        </p>
      </LegalSection>

      <LegalSection id="derechos" title="6. Tus derechos">
        <p>Como titular de los datos puedes, de forma gratuita (Ley 1581, art. 8):</p>
        <ul>
          <li>Conocer, actualizar y rectificar tus datos.</li>
          <li>Pedir prueba de la autorización que nos diste.</li>
          <li>Saber, si lo pides, qué uso le hemos dado a tus datos.</li>
          <li>
            Presentar quejas ante la{" "}
            <a href={SIC_URL} target="_blank" rel="noreferrer">
              Superintendencia de Industria y Comercio
            </a>{" "}
            después de haber hecho el trámite con nosotros.
          </li>
          <li>
            Revocar la autorización o pedir que borremos tus datos, salvo que
            la ley nos obligue a conservarlos.
          </li>
          <li>Acceder gratis a los datos que tratamos sobre ti.</li>
        </ul>
      </LegalSection>

      <LegalSection id="atencion" title="7. Quién atiende tus solicitudes">
        <p>
          Las consultas y reclamos sobre datos personales los atiende el
          responsable de la tienda por estos canales:
        </p>
        <ul>
          <li>WhatsApp: {MERCHANT.phone}</li>
          <li>Correo: {show(MERCHANT.email)}</li>
          <li>
            Personalmente: {MERCHANT.address}, {MERCHANT.city}
            {MERCHANT.hours ? `, ${MERCHANT.hours}` : ""}
          </li>
          <li>
            En línea: <a href={LEGAL_PATHS.pqr}>formulario de PQR</a>, que te
            entrega un número de radicado.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="procedimiento" title="8. Cómo ejercer tus derechos">
        <ul>
          <li>
            <strong>Consultas</strong> (qué datos tenemos y cómo los usamos):
            respondemos en máximo 10 días hábiles. Si no alcanzamos, te
            avisamos el motivo y respondemos en máximo 5 días hábiles más (Ley
            1581, art. 14).
          </li>
          <li>
            <strong>Reclamos</strong> (corregir, actualizar, borrar o revocar):
            indícanos tu nombre, la descripción de lo que pides, cómo
            contactarte y los documentos que quieras aportar. Respondemos en
            máximo 15 días hábiles desde el día siguiente a recibirlo; si no
            alcanzamos, te avisamos el motivo y respondemos en máximo 8 días
            hábiles más. Si falta información, te la pedimos dentro de los 5
            días siguientes; si pasan 2 meses sin que la envíes, entenderemos
            que desististe (Ley 1581, art. 15).
          </li>
          <li>
            Mientras se resuelve, marcamos tus datos como «reclamo en trámite».
            Si el reclamo no nos corresponde, lo trasladamos a quien deba
            resolverlo en máximo 2 días hábiles y te avisamos.
          </li>
          <li>
            Pueden ejercer estos derechos el titular, sus causahabientes, su
            representante o apoderado, y los representantes legales de los
            menores de edad.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="encargados" title="9. Proveedores y datos fuera de Colombia">
        <p>
          Para operar usamos proveedores que guardan o procesan datos por
          nuestra cuenta, algunos con servidores en Estados Unidos, país que la
          Superintendencia de Industria y Comercio reconoce con nivel adecuado
          de protección (Ley 1581, art. 26):
        </p>
        <ul>
          <li>Vercel Inc.: alojamiento del sitio web (Estados Unidos).</li>
          <li>WhatsApp (Meta Platforms): mensajería de pedidos y atención.</li>
          <li>
            Google LLC: medición y publicidad, solo si aceptas las cookies.
          </li>
          <li>
            El proveedor de servidores de nuestro sistema de inventario y
            facturación.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="cookies" title="10. Cookies y tecnologías similares">
        <p>
          Las cookies son pequeños archivos que el navegador guarda para
          recordar información. El sitio usa estas:
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th scope="col">Nombre</th>
                <th scope="col">De quién</th>
                <th scope="col">Para qué</th>
                <th scope="col">Duración</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>mdm.carrito (almacenamiento local)</td>
                <td>Propia, necesaria</td>
                <td>Guardar las prendas de tu carrito en tu dispositivo</td>
                <td>Hasta que vacíes el carrito</td>
              </tr>
              <tr>
                <td>mm-consent-v1 (almacenamiento local)</td>
                <td>Propia, necesaria</td>
                <td>Recordar si aceptaste o rechazaste las cookies</td>
                <td>12 meses</td>
              </tr>
              <tr>
                <td>_gcl_au, _gcl_ls</td>
                <td>Google Ads, solo si aceptas</td>
                <td>Medir qué anuncios generaron contactos por WhatsApp</td>
                <td>Hasta 90 días</td>
              </tr>
              <tr>
                <td>Cookies de doubleclick.net y google.com</td>
                <td>Google, solo si aceptas</td>
                <td>Remarketing: mostrar anuncios de la tienda a quienes ya la visitaron</td>
                <td>Según Google, hasta 13 meses</td>
              </tr>
              <tr>
                <td>_ga, _ga_*</td>
                <td>Google Analytics, solo si aceptas y si está activo</td>
                <td>Contar visitas y entender cómo se usa el sitio</td>
                <td>Hasta 2 años</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Terceros como Google usan cookies para mostrar anuncios según tus
          visitas anteriores a este y a otros sitios. Puedes desactivar los
          anuncios personalizados en la{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noreferrer">
            configuración de anuncios de Google
          </a>{" "}
          y leer{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noreferrer"
          >
            cómo usa Google los datos de los sitios que usan sus servicios
          </a>
          . También puedes borrar o bloquear las cookies desde tu navegador.
        </p>
        <p>
          Puedes cambiar tu decisión cuando quieras:{" "}
          <CookiePreferencesButton className="font-semibold text-primary underline underline-offset-2" />
          .
        </p>
      </LegalSection>

      <LegalSection id="seguridad" title="11. Seguridad y conservación">
        <p>
          El sitio funciona solo con conexión cifrada (HTTPS) y limitamos el
          acceso a los datos a las personas que atienden los pedidos. Guardamos
          los datos mientras sean necesarios para la finalidad informada y, los
          soportes de las ventas, por el tiempo que exige la ley comercial
          (hasta 10 años). Después los borramos.
        </p>
      </LegalSection>

      <LegalSection id="vigencia" title="12. Cambios y vigencia">
        <p>
          Esta política rige desde el{" "}
          {formatLegalDate(MERCHANT.policiesEffectiveDate)}. Si la cambiamos de
          forma sustancial, lo avisaremos en el sitio antes de aplicar los
          cambios. Las bases de datos se mantienen mientras exista la finalidad
          que justifica el tratamiento.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
