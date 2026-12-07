import type { CollectionConfig } from 'payload'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: { singular: 'Testimonial', plural: 'Testimonials' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'kind', 'show', 'order'],
    description: 'Client quotes and credits shown on the homepage, in this order.',
    group: 'Website',
  },
  defaultSort: 'order',
  access: { read: () => true },
  fields: [
    {
      name: 'kind',
      type: 'select',
      defaultValue: 'quote',
      required: true,
      options: [
        { label: 'Client quote', value: 'quote' },
        { label: 'Credit or recognition', value: 'credit' },
      ],
    },
    { name: 'quote', label: 'Quote or credit text', type: 'textarea', required: true, localized: true },
    {
      type: 'row',
      fields: [
        { name: 'name', label: 'Name or project', type: 'text', required: true },
        { name: 'role', label: 'Business or role', type: 'text', localized: true },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'source', label: 'Where it was posted', type: 'text', admin: { description: 'e.g. Facebook review' } },
        { name: 'link', type: 'text', admin: { description: 'Optional link to the original' } },
      ],
    },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    {
      type: 'row',
      fields: [
        { name: 'show', label: 'Show on the site', type: 'checkbox', defaultValue: true },
        { name: 'order', type: 'number', defaultValue: 10 },
      ],
    },
  ],
}
