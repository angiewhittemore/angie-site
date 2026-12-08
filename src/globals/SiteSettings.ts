import type { GlobalConfig } from 'payload'

const color = (name: string, label: string, def: string, description: string) => ({
  name,
  label,
  type: 'text' as const,
  defaultValue: def,
  admin: { description, width: '25%' },
  validate: (v: unknown) => (typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v)) || 'Use a hex color like #B84A72',
})

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Settings and colors',
  admin: { group: 'Website' },
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Colors',
          fields: [
            {
              type: 'row',
              fields: [
                color('colorAccent', 'Accent', '#002CFE', 'Buttons, links and key words (about 10% of the page)'),
                color('colorAccentDark', 'Accent, hover', '#0021C2', 'Buttons when pressed'),
                color('colorInk', 'Black', '#040203', 'Text and the dark sections (about 30%)'),
                color('colorBlush', 'Cream', '#FBF1E7', 'Main background (about 60%)'),
              ],
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            { name: 'email', type: 'email', required: true },
            {
              type: 'row',
              fields: [
                { name: 'whatsapp', label: 'WhatsApp number', type: 'text', admin: { description: 'Digits only, with country code, e.g. 50768120647' } },
                { name: 'whatsappDisplay', label: 'WhatsApp, as shown', type: 'text' },
                { name: 'whatsappMessage', label: 'First message', type: 'text', admin: { description: 'Pre-filled text when someone taps WhatsApp' } },
              ],
            },
            { name: 'ruc', label: 'RUC line', type: 'text' },
            { name: 'heroPhoto', label: 'Top photo (close-up)', type: 'upload', relationTo: 'media', admin: { description: 'Shown next to the headline. Use a photo with the background removed (PNG or WebP). Leave empty to keep the current one.' } },
            { name: 'aboutPhoto', label: 'About photo', type: 'upload', relationTo: 'media', admin: { description: 'Leave empty to keep the current photo.' } },
          ],
        },
        {
          label: 'Social',
          fields: [
            { name: 'facebook', type: 'text' },
            { name: 'instagram', type: 'text' },
            { name: 'linkedin', label: 'LinkedIn', type: 'text' },
            { name: 'x', label: 'X (Twitter)', type: 'text' },
          ],
        },
        {
          label: 'Google',
          fields: [
            {
              name: 'allowIndexing',
              label: 'Let Google show this site',
              type: 'checkbox',
              defaultValue: false,
              admin: { description: 'Leave off until the site is live at angiewhittemore.com. Preview addresses are always hidden from Google.' },
            },
            { name: 'gaId', label: 'Google Analytics ID', type: 'text', admin: { description: 'Starts with G-. Only counts visits on angiewhittemore.com once Google is allowed above, never on the preview.' } },
            { name: 'seoTitle', label: 'Homepage title', type: 'text', localized: true },
            { name: 'seoDescription', label: 'Homepage description', type: 'textarea', localized: true },
          ],
        },
      ],
    },
  ],
}
