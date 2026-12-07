import type { CollectionConfig } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Project', plural: 'Work' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'url', 'order'],
    description: 'Sites shown in the MacBook on the homepage, in this order.',
    group: 'Website',
  },
  defaultSort: 'order',
  access: { read: () => true },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'url', label: 'Website address', type: 'text', required: true },
        { name: 'order', type: 'number', defaultValue: 10, admin: { width: '20%' } },
      ],
    },
    { name: 'location', label: 'Type and place', type: 'text', localized: true },
    { name: 'description', type: 'textarea', localized: true },
    { name: 'tags', type: 'array', localized: true, maxRows: 4, fields: [{ name: 'tag', type: 'text', required: true }] },
    {
      name: 'screenshot',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'A tall full-page screenshot, about 900 px wide. Scrolls inside the MacBook.' },
    },
    { name: 'image', label: 'Built-in screenshot', type: 'text', admin: { readOnly: true, description: 'Used when no screenshot is uploaded above.' } },
  ],
}
