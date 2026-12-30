import "./Footer.css";
import AnpcLogo from "./AnpcLogo.jsx";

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
        <AnpcLogo />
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
      </section>
      {footerSidebarHtml ? (
        <section className="footer-sidebar">
          <h3>Hai în comunitatea noastră de newsletter!</h3>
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
    socialLinks = [],
  } = data;

  const links = socialLinks.length ? socialLinks : [
    { label: 'YouTube', url: 'https://www.youtube.com/@jackfi' },
    { label: 'Facebook', url: 'https://www.facebook.com/jackfi.ro' },
  ];

  return (
    <div className="jackfi-footer-root">
      <div className="jackfi-footer-follow" aria-label="Urmărește-ne pe rețelele sociale">
        <span>Urmărește-ne pe rețelele sociale</span>
        <div className="jackfi-footer-follow-links">
          {links.map((link, index) => <a className={index === 0 ? 'is-youtube' : 'is-facebook'} href={link.url} target="_blank" rel="noreferrer" aria-label={link.label} key={`${link.url}-${index}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={index === 0 ? 'M21.6 7.2a2.9 2.9 0 0 0-2-2C17.9 4.7 12 4.7 12 4.7s-5.9 0-7.6.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 1.9 12a30 30 0 0 0 .5 4.8 2.9 2.9 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.9 2.9 0 0 0 2-2 30 30 0 0 0 .5-4.8 30 30 0 0 0-.5-4.8ZM10 15.6V8.4l6 3.6-6 3.6Z' : 'M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z'} /></svg>{link.label}</a>)}
        </div>
      </div>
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
