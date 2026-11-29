import type { Metadata } from "next";

import { LegalPage, LegalSection } from "@/components/legal-page";
import { LEGAL_PATHS, MERCHANT, SIC_URL, show, STORE_POLICIES } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Términos y condiciones, cambios y garantías",
  description:
    "Cómo comprar uniformes en Manantial de Moda: precios, pagos, entregas, derecho de retracto, garantías, cambios y PQR, según la Ley 1480 de 2011.",
  path: LEGAL_PATHS.terms,
});

const PENDING = "Pendiente de definir por la tienda.";

const SECTIONS: [string, string][] = [
  ["proveedor", "Quién vende"],
  ["como-comprar", "Cómo comprar"],
  ["productos-y-precios", "Productos y precios"],
  ["pagos", "Medios de pago"],
  ["entregas", "Entregas"],
  ["retracto", "Derecho de retracto"],
  ["reversion", "Reversión del pago"],
  ["garantias", "Garantía legal"],
  ["cambios", "Cambios por talla o color"],
  ["pqr", "Peticiones, quejas y reclamos"],
  ["marcas", "Marcas de los colegios"],
  ["ley", "Ley aplicable y autoridad"],
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Términos y condiciones, cambios y garantías"
      sections={SECTIONS}
      intro={
        <p>
          Estas condiciones aplican a los pedidos de uniformes que haces desde
          este sitio y confirmas por WhatsApp. Cumplen el Estatuto del
          Consumidor (Ley 1480 de 2011, modificada por la Ley 2439 de 2024).
          Al pedir aceptas estas condiciones; puedes consultarlas, imprimirlas
          o guardarlas antes y después de tu compra.
        </p>
      }
    >
      <LegalSection id="proveedor" title="1. Quién vende">
        <ul>
          <li>Nombre comercial: {MERCHANT.tradeName}</li>
          <li>Titular o razón social: {show(MERCHANT.legalName)}</li>
          <li>NIT o cédula: {show(MERCHANT.taxId)}</li>
          <li>
            Dirección de notificación: {MERCHANT.address}, {MERCHANT.city}
          </li>
          <li>Teléfono y WhatsApp: {MERCHANT.phone}</li>
          <li>Correo: {show(MERCHANT.email)}</li>
          <li>Horario de atención: {show(MERCHANT.hours)}</li>
        </ul>
      </LegalSection>

      <LegalSection id="como-comprar" title="2. Cómo comprar">
        <ol>
          <li>Elige el colegio, la prenda, la talla y la cantidad en el catálogo.</li>
          <li>
            Agrega las prendas al carrito y envíalas en un solo mensaje de
            WhatsApp, o consulta una prenda directamente desde su ficha.
          </li>
          <li>
            Te respondemos con el resumen del pedido: cada prenda con su
            precio, el total, el costo de entrega si aplica y el tiempo de
            entrega. Puedes corregir o cancelar antes de confirmar.
          </li>
          <li>
            El pedido queda hecho cuando lo confirmas por escrito en el chat. A
            más tardar el día siguiente te enviamos la confirmación con el
            precio exacto, la forma de pago y la fecha de entrega.
          </li>
        </ol>
        <p>No hay pagos dentro del sitio web.</p>
      </LegalSection>

      <LegalSection id="productos-y-precios" title="3. Productos y precios">
        <p>
          Cada prenda muestra sus tallas, su precio por talla y si hay
          existencias. Las fotos muestran la prenda real; los colores pueden
          variar levemente según la pantalla. Los precios están en pesos
          colombianos y son el precio total: incluyen los impuestos que
          apliquen. El costo de la entrega a domicilio, si la pides, se informa
          por separado antes de confirmar.
        </p>
        <p>
          El precio y la disponibilidad que confirmamos por WhatsApp son los
          que respetamos. Si una talla se agotó, te lo decimos de inmediato y
          puedes elegir otra fecha, otra prenda o cancelar.
        </p>
      </LegalSection>

      <LegalSection id="pagos" title="4. Medios de pago">
        {STORE_POLICIES.paymentMethods ? (
          <ul>
            {STORE_POLICIES.paymentMethods.map((method) => (
              <li key={method}>{method}</li>
            ))}
          </ul>
        ) : (
          <p>{PENDING}</p>
        )}
        <p>Nunca te pedimos claves ni datos de tarjetas por WhatsApp.</p>
      </LegalSection>

      <LegalSection id="entregas" title="5. Entregas">
        <p>{STORE_POLICIES.delivery ?? PENDING}</p>
        <p>
          Plazo: {STORE_POLICIES.deliveryTime ?? "el que acordemos al confirmar el pedido"}.
          Si no se acuerda un plazo, la entrega se hará a más tardar 30 días
          calendario después del pedido. Si no podemos cumplir, puedes cancelar
          y te devolvemos el dinero en máximo 15 días calendario (Ley 1480,
          art. 50, lit. h).
        </p>
      </LegalSection>

      <LegalSection id="retracto" title="6. Derecho de retracto">
        <p>
          Si compraste a distancia (sin ver la prenda antes) y te la
          entregamos, puedes retractarte dentro de los 5 días hábiles
          siguientes a la entrega, sin dar explicaciones (Ley 1480, art. 47).
          Escríbenos por WhatsApp o usa el{" "}
          <a href={LEGAL_PATHS.pqr}>formulario de PQR</a> indicando la prenda y
          la fecha de entrega.
        </p>
        <ul>
          <li>
            Devuelve la prenda sin usar, en las mismas condiciones en que la
            recibiste. Los costos de la devolución corren por tu cuenta.
          </li>
          <li>
            Te devolvemos todo el dinero en máximo 15 días calendario después
            de recibir la prenda, por el mismo medio de pago o el que
            acordemos.
          </li>
          <li>
            No aplica a prendas confeccionadas o modificadas según tus
            especificaciones (por ejemplo, ajustes o bordados a pedido).
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="reversion" title="7. Reversión del pago">
        <p>
          Si pagaste con tarjeta de crédito, débito u otro instrumento de pago
          electrónico y el pedido no llegó, no corresponde a lo pedido, es
          defectuoso, o fue un fraude u operación no solicitada, puedes pedir la
          reversión del pago dentro de los 5 días hábiles siguientes a la fecha
          en que lo supiste o debiste saber (Ley 1480, art. 51): avísanos y
          presenta la queja ante el emisor del medio de pago.
        </p>
      </LegalSection>

      <LegalSection id="garantias" title="8. Garantía legal">
        <p>
          Respondemos por la calidad, idoneidad y seguridad de las prendas (Ley
          1480, arts. 7 a 16). Término de la garantía:{" "}
          {STORE_POLICIES.warrantyTerm ?? PENDING} El término corre desde la
          entrega.
        </p>
        <p>
          Si la prenda tiene un defecto de fabricación, la reparamos sin costo;
          si no se puede reparar o el defecto se repite, la cambiamos por otra
          igual o te devolvemos el dinero. No cubre el desgaste normal, los
          daños por mal uso ni por no seguir las instrucciones de lavado de la
          etiqueta. Para reclamar, escríbenos o usa el formulario de PQR:
          respondemos en máximo 15 días hábiles.
        </p>
      </LegalSection>

      <LegalSection id="cambios" title="9. Cambios por talla o color">
        <p>{STORE_POLICIES.exchangePolicy ?? PENDING}</p>
      </LegalSection>

      <LegalSection id="pqr" title="10. Peticiones, quejas y reclamos">
        <p>
          Puedes radicar peticiones, quejas, reclamos, solicitudes de
          garantía o de retracto en el{" "}
          <a href={LEGAL_PATHS.pqr}>formulario de PQR</a>, que te entrega un
          número de radicado con fecha y hora para hacer seguimiento. También
          por WhatsApp ({MERCHANT.phone}) o en la tienda. Respondemos en máximo
          15 días hábiles.
        </p>
      </LegalSection>

      <LegalSection id="marcas" title="11. Marcas de los colegios">
        <p>
          Los nombres y escudos de los Colegios Arquidiocesanos y de Comfandi
          pertenecen a sus titulares. En este sitio se mencionan solo para
          identificar el uniforme que corresponde a cada colegio.
        </p>
      </LegalSection>

      <LegalSection id="ley" title="12. Ley aplicable y autoridad">
        <p>
          Estas condiciones se rigen por la ley colombiana. La autoridad de
          protección al consumidor es la{" "}
          <a href={SIC_URL} target="_blank" rel="noreferrer">
            Superintendencia de Industria y Comercio (www.sic.gov.co)
          </a>
          . El tratamiento de tus datos se explica en la{" "}
          <a href={LEGAL_PATHS.privacy}>política de tratamiento de datos</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
