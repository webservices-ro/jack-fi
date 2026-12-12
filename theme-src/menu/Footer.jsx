import { Fragment } from 'react'

function Html({ html }) {
  return html ? <div dangerouslySetInnerHTML={{ __html: html }} style={{ display: 'contents' }} /> : null
}

export default function Footer({ data = {} }) {
  const {
    copyrightClass = '', copyrightHtml = '', footerClass = '', footerMainHtml = '',
    footerSidebarHtml = '', newsletterHtml = '', showFooter = true, showNewsletter = false,
  } = data

  return (
    <Fragment>
      {showNewsletter ? (
        <div className="group" id="newsletter-form">
          <div className="inner"><Html html={newsletterHtml} /></div>
        </div>
      ) : null}

      {showFooter ? (
        <div className={`group ${footerClass}`} id="footer">
          <div className="inner">
            <div className="footer-main"><Html html={footerMainHtml} /></div>
            {footerSidebarHtml ? (
              <div className="footer-sidebar"><Html html={footerSidebarHtml} /></div>
            ) : null}
            <div className="clear" />
          </div>
        </div>
      ) : null}

      <div className={`group ${copyrightClass}`} id="copyright">
        <div className="inner group"><Html html={copyrightHtml} /></div>
      </div>
    </Fragment>
  )
}
