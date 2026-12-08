import type { CollectionConfig, Field } from 'payload'

const ICONS = [
  { label: 'Laptop (websites)', value: 'web' },
  { label: 'Magnifier (SEO)', value: 'seo' },
  { label: 'House (real estate)', value: 're' },
  { label: 'Phone (social)', value: 'social' },
  { label: 'Chat bubble (AI)', value: 'ai' },
  { label: 'Servers (hosting)', value: 'host' },
  { label: 'Envelope (email)', value: 'mail' },
  { label: 'Camera (photo and video)', value: 'cam' },
  { label: 'Palm (travel)', value: 'travel' },
]

const pair = (name: string, label: string, long = false): Field[] => [
  { name: `${name}Title`, label, type: 'text', required: true },
  { name: `${name}Text`, label: 'Text', type: long ? 'textarea' : 'textarea', required: true },
]

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Service', plural: 'Services' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'onHomepage', 'order', 'updatedAt'],
    description: 'Each service has its own page at /services/<slug>. Switch the language at the top right to edit the Spanish version.',
    group: 'Website',
  },
  defaultSort: 'order',
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Basics',
          fields: [
            { name: 'title', type: 'text', required: true, localized: true },
            { name: 'seoTitle', label: 'Google title', type: 'text', localized: true, admin: { description: 'The blue link in Google results. About 60 characters. Leave empty to use the service name.' } },
            { name: 'seoDescription', label: 'Google description', type: 'textarea', localized: true, admin: { description: 'The text under the link in Google results. About 150 characters. Leave empty to use the intro paragraph.' } },
            {
              type: 'row',
              fields: [
                { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { description: 'English web address, e.g. websites', width: '33%' } },
                { name: 'slugEs', label: 'Spanish slug', type: 'text', admin: { description: 'Used for the Spanish page, e.g. diseno-web', width: '33%' } },
                { name: 'icon', type: 'select', options: ICONS, required: true, defaultValue: 'web', admin: { width: '33%' } },
              ],
            },
            { name: 'menuBlurb', label: 'Menu blurb', type: 'text', localized: true, admin: { description: 'One short line under the name in the Services menu.' } },
            {
              type: 'row',
              fields: [
                { name: 'onHomepage', label: 'Show on the homepage', type: 'checkbox', defaultValue: false },
                { name: 'hidden', label: 'Hide from the site', type: 'checkbox', defaultValue: false, admin: { description: 'Keeps the page saved but removes it everywhere on the site.' } },
                { name: 'order', type: 'number', defaultValue: 10, admin: { description: 'Lower numbers come first.' } },
              ],
            },
            { name: 'homeBlurb', label: 'Homepage blurb', type: 'textarea', localized: true, admin: { condition: (d) => Boolean(d?.onHomepage) } },
          ],
        },
        {
          label: 'Page',
          fields: [
            { name: 'h1', label: 'Page headline', type: 'text', required: true, localized: true },
            { name: 'lede', label: 'Intro paragraph', type: 'textarea', required: true, localized: true, admin: { description: 'Also used as the Google description.' } },
            { name: 'get', label: 'What you get', type: 'array', localized: true, maxRows: 6, fields: pair('item', 'Title') },
            { name: 'steps', label: 'How it works', type: 'array', localized: true, maxRows: 5, fields: pair('step', 'Step') },
            { name: 'showWork', label: 'Show recent sites on this page', type: 'checkbox', defaultValue: false },
          ],
        },
        {
          label: 'Price and FAQ',
          fields: [
            { name: 'priceLabel', label: 'Price', type: 'text', localized: true, admin: { description: 'e.g. From $200 a month, or Priced for your project' } },
            { name: 'priceNote', label: 'Price note', type: 'textarea', localized: true },
            {
              name: 'plans',
              label: 'Price options',
              type: 'array',
              localized: true,
              maxRows: 4,
              admin: { description: 'Optional. Shows price cards side by side instead of the single price above.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', type: 'text', required: true },
                    { name: 'price', type: 'text', required: true, admin: { description: 'e.g. $400' } },
                    { name: 'unit', type: 'text', admin: { description: 'e.g. one-time, per month' } },
                  ],
                },
                { name: 'blurb', label: 'Short description', type: 'text' },
                { name: 'features', label: 'What is included', type: 'textarea', admin: { description: 'One per line.' } },
                { name: 'note', label: 'Small print', type: 'text' },
                { name: 'recommended', type: 'checkbox', defaultValue: false },
              ],
            },
            {
              name: 'faq',
              label: 'Questions',
              type: 'array',
              localized: true,
              fields: [
                { name: 'q', label: 'Question', type: 'text', required: true },
                { name: 'a', label: 'Answer', type: 'textarea', required: true },
              ],
            },
            { name: 'related', label: 'Goes well with', type: 'relationship', relationTo: 'services', hasMany: true, maxRows: 3 },
          ],
        },
      ],
    },
  ],
}
