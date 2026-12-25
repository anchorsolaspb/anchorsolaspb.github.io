(() => {
  const {
    Button,
    IconButton,
    Logo,
    Icon
  } = window.AnchorSolasDesignSystem_897ee1;
  const A = '../../assets/';
  const res = u => {
    const k = (u || '').split('/').pop();
    return window.__RES && window.__RES[k] || u;
  };
  function Photo({
    label,
    h = 320,
    dark,
    src,
    pos = 'center',
    style
  }) {
    if (src) return React.createElement("div", {
      style: {
        height: h,
        background: 'var(--navy-900)',
        overflow: 'hidden',
        ...style
      }
    }, React.createElement("img", {
      src: res(src),
      alt: label || '',
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: pos,
        display: 'block',
        transform: 'scale(1.06)'
      }
    }));
    return React.createElement("div", {
      style: {
        height: h,
        background: dark ? 'repeating-linear-gradient(135deg,#1C2D4A 0 14px,#223557 14px 28px)' : 'repeating-linear-gradient(135deg,#EDEAE2 0 14px,#E5E1D7 14px 28px)',
        display: 'grid',
        placeItems: 'center',
        ...style
      }
    }, React.createElement("span", {
      style: {
        font: '500 11px/1 var(--font-sans)',
        letterSpacing: '.14em',
        textTransform: 'uppercase',
        color: dark ? 'var(--navy-200)' : 'var(--stone-500)'
      }
    }, label));
  }
  function Eyebrow({
    children,
    inverse
  }) {
    return React.createElement("div", {
      style: {
        font: '600 12px/1 var(--font-sans)',
        letterSpacing: 'var(--ls-eyebrow)',
        textTransform: 'uppercase',
        color: inverse ? 'var(--beacon-300)' : 'var(--text-accent)'
      }
    }, children);
  }
  function Header({
    page,
    go,
    inverse
  }) {
    const items = [['home', 'Home'], ['about', 'About'], ['events', 'Events'], ['book', 'Book Us']];
    return React.createElement("header", {
      className: "aspb-header",
      style: {
        position: 'sticky',
        top: 0,
        zIndex: 20,
        background: inverse ? 'var(--navy-800)' : 'rgba(246,244,239,.92)',
        backdropFilter: 'blur(8px)',
        borderBottom: inverse ? '1px solid var(--border-on-inverse)' : '1px solid var(--border-hairline)'
      }
    }, React.createElement("div", {
      style: {
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        padding: '0 var(--gutter)',
        height: 76,
        display: 'flex',
        alignItems: 'center',
        gap: 32
      }
    }, React.createElement("a", {
      href: "/",
      "aria-label": "Anchor Solas Pipe Band home",
      onClick: e => {
        e.preventDefault();
        go('home');
      },
      style: {
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        textDecoration: 'none'
      }
    }, React.createElement(Logo, {
      variant: "mark",
      color: inverse ? 'white' : 'navy',
      height: 40,
      basePath: A,
      src: res(A + 'logo-mark-' + (inverse ? 'white' : 'navy') + '.png')
    }), React.createElement("span", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 3
      }
    }, React.createElement("span", {
      style: {
        font: '600 15px/1 var(--font-sans)',
        letterSpacing: '.08em',
        color: inverse ? 'var(--paper)' : 'var(--navy-800)'
      }
    }, "ANCHOR SOLAS"), React.createElement("span", {
      style: {
        font: '500 10px/1 var(--font-sans)',
        letterSpacing: '.3em',
        color: inverse ? 'var(--navy-200)' : 'var(--text-muted)'
      }
    }, "PIPE BAND"))), React.createElement("nav", {
      style: {
        display: 'flex',
        gap: 28,
        marginLeft: 'auto'
      }
    }, items.map(([k, l]) => React.createElement("a", {
      key: k,
      href: k === 'home' ? '/' : '/' + k + '/',
      "aria-current": page === k ? 'page' : undefined,
      className: page === k ? '' : 'aspb-navlink',
      onClick: e => {
        e.preventDefault();
        go(k);
      },
      style: {
        cursor: 'pointer',
        textDecoration: 'none',
        font: '600 12px/1 var(--font-sans)',
        letterSpacing: 'var(--ls-label)',
        textTransform: 'uppercase',
        paddingBottom: 6,
        borderBottom: '2px solid ' + (page === k ? inverse ? 'var(--beacon-500)' : 'var(--navy-800)' : 'transparent'),
        color: inverse ? 'var(--paper)' : 'var(--navy-800)'
      }
    }, l)))));
  }
  const SOCIALS = [['https://www.instagram.com/anchorsolas_pb/', 'instagram', 'Anchor Solas Pipe Band on Instagram', 'Instagram @anchorsolas_pb'], ['https://www.youtube.com/@anchorsolaspb', 'youtube', 'Anchor Solas Pipe Band on YouTube', 'YouTube @anchorsolaspb']];
  function Footer({
    go
  }) {
    const L = {
      font: '400 13px/1.6 var(--font-sans)',
      color: 'var(--paper)',
      textDecoration: 'none',
      cursor: 'pointer'
    };
    const H = ({
      children
    }) => React.createElement("div", {
      style: {
        font: '600 10px/1 var(--font-sans)',
        letterSpacing: '.24em',
        color: 'var(--beacon-300)',
        marginBottom: 10
      }
    }, children);
    return React.createElement("footer", {
      className: "aspb-footer",
      style: {
        background: 'var(--navy-900)',
        color: 'var(--navy-200)'
      }
    }, React.createElement("div", {
      className: "aspb-footer-grid",
      style: {
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        padding: '28px var(--gutter) 20px',
        display: 'grid',
        gridTemplateColumns: 'auto auto auto',
        justifyContent: 'space-between',
        gap: '20px 32px',
        alignItems: 'start'
      }
    }, React.createElement("div", {
      className: "aspb-footer-band"
    }, React.createElement(H, null, "BAND"), React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '4px 20px'
      }
    }, [['about', 'About'], ['events', 'Events'], ['book', 'Book Us']].map(([k, l]) => React.createElement("a", {
      key: k,
      href: '/' + k + '/',
      className: "aspb-link",
      onClick: e => {
        e.preventDefault();
        go(k);
      },
      style: L
    }, l)))), React.createElement("div", {
      className: "aspb-footer-contact"
    }, React.createElement(H, null, "CONTACT"), React.createElement("a", {
      href: "mailto:admin@anchorsolaspb.com",
      className: "aspb-link",
      style: L
    }, "admin@", React.createElement("wbr", null), "anchorsolaspb.com")), React.createElement("div", {
      className: "aspb-footer-follow"
    }, React.createElement(H, null, "SOCIALS"), React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        marginTop: -4
      }
    }, SOCIALS.map(([href, name, label, title]) => React.createElement("a", {
      key: name,
      href: href,
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": label,
      title: title,
      className: "aspb-social",
      style: {
        display: 'inline-grid',
        placeItems: 'center',
        width: 32,
        height: 32,
        borderRadius: '50%',
        color: 'var(--paper)',
        border: '1px solid var(--border-on-inverse)'
      }
    }, React.createElement(Icon, {
      name: name,
      size: 16
    })))))), React.createElement("div", {
      className: "aspb-footer-bar",
      style: {
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        padding: '12px var(--gutter)',
        borderTop: '1px solid var(--border-on-inverse)',
        font: '400 12px/1.4 var(--font-sans)',
        display: 'flex',
        justifyContent: 'space-between',
        gap: '4px 12px',
        flexWrap: 'wrap'
      }
    }, React.createElement("span", null, "© ", new Date().getFullYear(), " Anchor Solas Pipe Band \xB7 ", React.createElement("a", {
      href: "/privacy/",
      className: "aspb-link",
      onClick: e => {
        e.preventDefault();
        go('privacy');
      },
      style: {
        color: 'inherit',
        textDecoration: 'none'
      }
    }, "Privacy")), React.createElement("span", {
      style: {
        fontStyle: 'italic',
        fontFamily: 'var(--font-serif)',
        fontSize: 13
      }
    }, "Anchored in sound, bright in spirit!")));
  }
  function Section({
    children,
    bg,
    style
  }) {
    return React.createElement("section", {
      style: {
        background: bg
      }
    }, React.createElement("div", {
      style: {
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        padding: 'var(--sec-y) var(--gutter)',
        ...style
      }
    }, children));
  }
  const P = '../../assets/photos/';
  Object.assign(window, {
    res,
    Photo,
    Eyebrow,
    Header,
    Footer,
    Section,
    ASSETS: A,
    P
  });
})();