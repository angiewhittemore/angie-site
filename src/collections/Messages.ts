import type { CollectionConfig } from 'payload'

// Messages sent from the contact pop-up on the site.
export const Messages: CollectionConfig = {
  slug: 'messages',
  labels: { singular: 'Message', plural: 'Messages' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'industry', 'status', 'createdAt'],
    description: 'Sent from the contact form on the site. Newest first.',
    group: 'Inbox',
  },
  defaultSort: '-createdAt',
  access: {
    // The site saves messages through its own route; nobody can post here directly.
    create: () => false,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Replied', value: 'replied' },
        { label: 'Done', value: 'done' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'email', type: 'email', required: true },
        { name: 'phone', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'industry', type: 'text' },
        { name: 'services', label: 'Interested in', type: 'text' },
      ],
    },
    { name: 'otherServices', label: 'Other services', type: 'textarea' },
    { name: 'message', label: 'Details', type: 'textarea' },
    {
      type: 'row',
      fields: [
        { name: 'language', type: 'text', admin: { readOnly: true, position: 'sidebar' } },
        { name: 'page', label: 'Sent from page', type: 'text', admin: { readOnly: true, position: 'sidebar' } },
      ],
    },
  ],
}
