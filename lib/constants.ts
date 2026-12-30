const dateOptions: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
};

const description =
  'Senior Full-Stack Agentic Engineer, software and AI enthusiast, and proud father';

const domain = 'arturocampos.dev';

const shortDateOptions: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
};

const siteBaseUrl = `https://${domain}`;

const title = 'Arturo Campos – Senior Full-Stack Agentic Engineer';

// A page that sets its own `openGraph` replaces the root layout's, image
// included, so it has to add this one back.
const ogImage = {
  url: '/images/og.png',
  width: 1200,
  height: 675,
  alt: title,
};

export {
  dateOptions,
  description,
  domain,
  ogImage,
  shortDateOptions,
  siteBaseUrl,
  title,
};
