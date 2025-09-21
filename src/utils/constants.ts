export const EMPTY_MJML = `<mjml>
    <mj-body>
      <mj-section>
        <mj-column>
          <mj-text>Update me!</mj-text>
        </mj-column>
      </mj-section>
    </mj-body>
  </mjml>`;

export const EMPTY_SMS = 'Hello this a template SMS message.';

export const MESSAGE_TYPES_OPTIONS = [
  { value: 'EMAIL', name: 'EMAIL' },
  { value: 'SMS', name: 'SMS' }
];

export const CONTACT_DELIVERY_POLICIES = [
  { value: 'WOD', name: 'WOD' },
  { value: 'WODSAT', name: 'WODSAT' },
  { value: 'WODWE', name: 'WODWE' },
  { value: 'ANYTIME', name: 'ANYTIME' },
  { value: 'DEFAULT', name: 'DEFAULT' },
  { value: '86400', name: '86400' }
];
