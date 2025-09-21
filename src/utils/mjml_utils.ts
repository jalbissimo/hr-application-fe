import _ from 'lodash';

const HEADER_TYPE = 1;
const FOOTER_TYPE = 2;
const CONTENT_TYPE = 3;
const BODY_TYPE = 4;

export const getBody = (mjml) => {
  return getSection(mjml, BODY_TYPE);
};

export const getHeader = (mjml) => {
  return getSection(mjml, HEADER_TYPE);
};

export const getFooter = (mjml) => {
  return getSection(mjml, FOOTER_TYPE);
};

export const getContent = (mjml) => {
  return _(mjml).filter({ type: CONTENT_TYPE }).value();
};

const getSection = (mjml, type) => {
  return _(mjml).filter({ type: type }).value()[0];
};

const getContentPart = (mjml) => {
  return _(mjml).filter({ type: CONTENT_TYPE }).orderBy(['orderNo']).map('messagePart').value();
};

export const rebuildMJML = (mjml) => {
  const contentMJML = getContentPart(mjml);
  const headerMJML = getHeader(mjml).messagePart;
  const footerMJML = getFooter(mjml).messagePart;
  const bodyMJML = getBody(mjml).messagePart;

  return `<mjml>\n${bodyMJML}\n${headerMJML}\n${contentMJML}\n${footerMJML}\n</mj-body></mjml>`;
};
