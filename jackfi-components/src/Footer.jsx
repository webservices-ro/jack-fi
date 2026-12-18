import "./Footer.css";
import { useState } from "react";

function Html({ html }) {
  return html ? (
    <div
      dangerouslySetInnerHTML={{ __html: html }}
      style={{ display: "contents" }}
    />
  ) : null;
}

const productImage = (color) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 70"><rect width="90" height="70" fill="#222"/><rect x="22" y="12" width="46" height="46" rx="4" fill="${color}"/><circle cx="45" cy="35" r="13" fill="#111"/><circle cx="45" cy="35" r="7" fill="#444"/><rect x="28" y="57" width="34" height="3" fill="#aaa"/></svg>`)}`;

const popularProducts = [
  ["JBL Stage 220P", "3715 lei", "2890 lei", productImage("#353535")],
  ["JBL Stage 200P", "3080 lei", "2390 lei", productImage("#51443c")],
  ["JBL Stage 280F", "7700 lei", "6490 lei", productImage("#e8e8e8")],
  ["JBL Stage 260F", "6600 lei", "4990 lei", productImage("#f2f2f2")],
  ["Neotech Neet 1008 2m", "2550 lei", "1990 lei", productImage("#151515")],
];

function NewsletterForm({ form }) {
  const [configurationError, setError] = useState(false);
  const action = form?.action?.trim();

  return (
    <section className="jackfi-footer-newsletter">
      <h3>
        Pentru a fi la curent cu ultimele noutăți și știri, abonați-vă la
        Newsletter
      </h3>
      <form
        className="jackfi-newsletter-form"
        action={action || undefined}
        method={form?.method || "post"}
        onSubmit={(event) => {
          if (!action) {
            event.preventDefault();
            setError(true);
          }
        }}
      >
        <label>
          Email Address*
          <input
            type="email"
            name={form?.emailFieldName || "EMAIL"}
            required
          />
        </label>
        <label>
          First Name
          <input type="text" name="FNAME" />
        </label>
        <label>
          Last Name
          <input type="text" name="LNAME" />
        </label>
        <small>* = câmp necesar</small>
        <fieldset>
          <legend>Preferred Format</legend>
          <label>
            <input
              type="radio"
              name="EMAILTYPE"
              value="html"
              defaultChecked
            />{" "}
            HTML
          </label>
          <label>
            <input type="radio" name="EMAILTYPE" value="text" /> Text
          </label>
        </fieldset>
        {(form?.hiddenFields || []).map(({ name, value }) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))}
        <button type="submit">Abonează-te</button>
      </form>
      {configurationError ? (
        <p className="jackfi-newsletter-warning" role="alert">
          Formularul de abonare nu este configurat.
        </p>
      ) : null}
    </section>
  );
}

function DefaultFooter({ newsletterForm, showNewsletter }) {
  return (
    <div
      className={`jackfi-footer-fallback${showNewsletter ? " has-newsletter" : ""}`}
    >
      <section>
        <h3>Linkuri Utile</h3>
        <a href="/termeni-conditii/">Termeni &amp; Condiții</a>
        <a href="/blog/">BLOG</a>
        <a href="/contact/">Contact</a>
        <a href="/cum-cumpar/">Cum Cumpăr</a>
        <a href="/retur/">Returnarea produselor</a>
        <a href="/contul-meu/">Contul Meu</a>
        <a href="/status-comanda/">Status Comanda</a>
        <a href="/contact/">Find us on Google+</a>
      </section>
      <section>
        <h3>Cum ne găsești</h3>
        <strong>Office:</strong>
        <p>
          <a href="tel:0724065445">0724.065.445</a>
          <br />
          <a href="tel:0723425255">0723.425.255</a>
        </p>
        <a href="mailto:support@jack-fi.ro">support@jack-fi.ro</a>
        <strong>Departament Vânzări:</strong>
        <p>
          <a href="tel:0724065445">0724.065.445</a>
        </p>
        <a href="mailto:sales@audioconcept.ro">sales@audioconcept.ro</a>
        <strong>Departament Tehnic:</strong>
        <p>
          <a href="tel:0724065445">0724.065.445</a>
        </p>
        <a href="mailto:sales@audioconcept.ro">sales@audioconcept.ro</a>
        <strong>Adresa noastră este:</strong>
        <p className="jackfi-footer-address">
          Str. IZVOR 82-84
          <br />
          ORAR Luni-Vineri 12-20
          <br />
          Sâmbăta cu programare
          <br />
          PREALABILA 11-16
          <br />
          Pentru detalii și programări inclusiv sâmbăta vă rugăm sunați la{" "}
          <a href="tel:0724065445">0724.065.445</a>
        </p>
        <img
          className="jackfi-footer-map"
          src="https://www.jack-fi.ro/wp-content/uploads/2012/04/minimap.jpg"
          alt="Hartă - Str. Izvor 82-84"
          loading="lazy"
        />
        <p>
          <a href="/protectia-consumatorului/">ANPC</a> Asociația Națională
          pentru Protecția Consumatorului
        </p>
      </section>
      <section>
        <h3>Cele mai căutate produse</h3>
        {popularProducts.map(([name, oldPrice, price, image]) => (
          <a
            className="jackfi-footer-product"
            href="/categorie/boxe/"
            key={name}
          >
            <img src={image} alt="" />
            <span>
              <b>{name}</b>
              <small>
                <del>{oldPrice}</del> {price}
              </small>
            </span>
          </a>
        ))}
      </section>
      {showNewsletter ? <NewsletterForm form={newsletterForm} /> : null}
    </div>
  );
}

export default function Footer({ data = {} }) {
  const {
    copyrightClass = "",
    copyrightHtml = "",
    footerClass = "",
    footerMainHtml = "",
    footerSidebarHtml = "",
    newsletterForm = null,
    showNewsletter = false,
    showFooter = true,
  } = data;

  return (
    <div className="jackfi-footer-root">
      {showFooter ? (
        <div className={`group ${footerClass}`} id="footer">
          <div className="inner">
            {footerMainHtml ? (
              <div
                className={`jackfi-footer-fallback${showNewsletter ? " has-newsletter" : ""}`}
              >
                <Html html={footerMainHtml} />
                {showNewsletter ? (
                  <NewsletterForm form={newsletterForm} />
                ) : null}
              </div>
            ) : (
              <DefaultFooter
                newsletterForm={newsletterForm}
                showNewsletter={showNewsletter}
              />
            )}
            {footerSidebarHtml ? (
              <div className="footer-sidebar">
                <Html html={footerSidebarHtml} />
              </div>
            ) : null}
            <div className="clear" />
          </div>
        </div>
      ) : null}

      <div className={`group ${copyrightClass}`} id="copyright">
        <div className="inner group">
          <Html html={copyrightHtml} />
        </div>
      </div>
    </div>
  );
}
