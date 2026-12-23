import "./Footer.css";

function Html({ html }) {
  return html ? (
    <div
      dangerouslySetInnerHTML={{ __html: html }}
      style={{ display: "contents" }}
    />
  ) : null;
}

function DefaultFooter({ menuHtml, hoursHtml, footerSidebarHtml }) {
  return (
    <div className="jackfi-footer-fallback has-newsletter">
      <section>
        <h3>Linkuri Utile</h3>
        {menuHtml ? <div className="jackfi-footer-menu"><Html html={menuHtml} /></div> : null}
      </section>
      <section>
        <h3>Cum ne găsești</h3>
        <strong>Office:</strong>
        <p>
          <a href="tel:0724065445">0724.065.445</a><br />
          <a href="tel:0723425255">0723.425.255</a>
        </p>
        <a href="mailto:support@jack-fi.ro">support@jack-fi.ro</a>
        <strong>Departament Vânzări:</strong>
        <p><a href="tel:0724065445">0724.065.445</a></p>
        <a href="mailto:sales@audioconcept.ro">sales@audioconcept.ro</a>
        <strong>Departament Tehnic:</strong>
        <p><a href="tel:0724065445">0724.065.445</a></p>
        <a href="mailto:sales@audioconcept.ro">sales@audioconcept.ro</a>
      </section>
      <section className="jackfi-footer-location">
        <h3>Unde ne găsești</h3>
        {hoursHtml ? <Html html={hoursHtml} /> : <p className="jackfi-footer-address">Str. IZVOR 82-84<br />ORAR Luni-Vineri 12-20<br />Sâmbăta cu programare<br />PREALABILA 11-16<br />Pentru detalii și programări inclusiv sâmbăta vă rugăm sunați la <a href="tel:0724065445">0724.065.445</a></p>}
        {/* <img className="jackfi-footer-map" src="https://www.jack-fi.ro/wp-content/uploads/2012/04/minimap.jpg" alt="Hartă - Str. Izvor 82-84" loading="lazy" /> */}
        <iframe
          className="jackfi-footer-google-map"
          src="https://www.google.com/maps?q=Strada+Izvor+82-84,+Bucuresti&output=embed"
          title="Hartă Google Maps - Str. Izvor 82-84"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <p>
          <a
            href="https://reclamatiisal.anpc.ro/"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/wp-content/uploads/2026/12/sal_litigii.png"
              alt="Soluționarea alternativă a litigiilor - ANPC"
              loading="lazy"
            />
          </a>
        </p>
      </section>
      {footerSidebarHtml ? (
        <section className="footer-sidebar">
          <h3>Pentru a fi la curent cu ultimele noutăți și știri, abonați-vă la Newsletter</h3>
          <Html html={footerSidebarHtml} />
        </section>
      ) : null}
    </div>
  );
}

export default function Footer({ data = {} }) {
  const {
    copyrightHtml = "",
    footerClass = "",
    footerMainHtml = "",
    footerMenuHtml = "",
    footerHoursHtml = "",
    footerSidebarHtml = "",
    showNewsletter = false,
    showFooter = true,
  } = data;

  return (
    <div className="jackfi-footer-root">
      {showFooter ? (
        <div className={`group ${footerClass}`} id="footer">
          <div className="inner">
            <DefaultFooter
              menuHtml={footerMenuHtml}
              hoursHtml={footerHoursHtml}
              footerSidebarHtml={footerSidebarHtml}
            />
            <div className="clear" />
          </div>
        </div>
      ) : null}

      <div id="copyright">
        <div className="jackfi-footer-copyright">
          <Html html={copyrightHtml} />
        </div>
      </div>
    </div>
  );
}
