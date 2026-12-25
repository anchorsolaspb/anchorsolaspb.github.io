(() => {
  const TO = 'admin@anchorsolaspb.com';
  const UPDATED = '25 December 2026';
  const link = (href, text) => React.createElement("a", {
    href: href,
    target: href.startsWith('mailto:') ? undefined : '_blank',
    rel: href.startsWith('mailto:') ? undefined : 'noopener noreferrer'
  }, text);
  // [heading, blocks]. A string is a paragraph, an array of arrays is a bullet list
  const SECTIONS = [['What we collect', [[["When you send the booking form or email us: your name, email address, event type, date, line-up, budget and anything you write in the remarks."], ["When you visit the site: basic technical details such as your IP address and browser, recorded by the companies that host the site and run the form."], ["At performances and band events: photos and videos, some of which we share here and on our social media."]], "This site does not use cookies, advertising or visitor tracking."]], ['How we use it', ["We use your enquiry details to reply to you, prepare a quote, and plan and carry out your booking. We use photos and videos to show what the band does.", "We do not sell your details or add you to a mailing list."]], ['Who handles it', [[["Band members who need the details to answer your enquiry or run your event."], [link('https://web3forms.com/privacy', 'Web3Forms'), ", which delivers the booking form to our inbox and keeps a copy for a limited time."], ["Google, which provides our email."], ["GitHub, which hosts this site."]], "These companies may store data outside Singapore. If you would rather not use the form, email us directly. We may also share details where the law requires it."]], ['How long we keep it', ["If an enquiry does not lead to a booking, we delete it from our inbox within 12 months. We keep booking details for as long as we need them for our records or by law.", "Web3Forms deletes its copy automatically, no later than 3 years after you send the form."]], ['Your choices', ["You can ask to see the details we hold about you, correct them, or withdraw your consent and have them deleted. If you withdraw consent before your event, we may not be able to go ahead with the booking.", "If you, or your child, appear in a photo or video you would like taken down, tell us which one and we will remove it from this site and our social media."]], ['Contact us', [["For any request or concern about personal data, write to our Data Protection Officer at ", link('mailto:' + TO, TO), "."], ["If you are not satisfied with our reply, you can contact Singapore's ", link('https://www.pdpc.gov.sg/', 'Personal Data Protection Commission'), "."]]]];
  const kids = parts => parts.map((x, i) => React.createElement(React.Fragment, {
    key: i
  }, x));
  const Block = ({
    b
  }) => {
    if (typeof b === 'string') return React.createElement("p", null, b);
    if (b.every(Array.isArray)) return React.createElement("ul", null, b.map((li, i) => React.createElement("li", {
      key: i
    }, kids(li))));
    return React.createElement("p", null, kids(b));
  };
  function PrivacyScreen() {
    return React.createElement(Section, null, React.createElement("div", {
      className: "aspb-privacy"
    }, React.createElement(Eyebrow, null, "Your personal data"), React.createElement("h1", null, "Privacy ", React.createElement("em", null, "notice.")), React.createElement("p", {
      className: "aspb-privacy-lede"
    }, "How Anchor Solas Pipe Band collects, uses and looks after personal data, in line with Singapore's Personal Data Protection Act."), React.createElement("p", {
      className: "aspb-privacy-date"
    }, "Last updated ", UPDATED), SECTIONS.map(([h, blocks]) => React.createElement("section", {
      key: h
    }, React.createElement("h2", null, h), blocks.map((b, i) => React.createElement(Block, {
      key: i,
      b: b
    }))))));
  }
  window.PrivacyScreen = PrivacyScreen;
})();
