import type { Field, GlobalConfig } from 'payload'
import { homeFields } from '../site/homeFields'

const tabs = [...new Set(homeFields.map((f) => f.tab))]

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Homepage',
  admin: {
    group: 'Website',
    description: 'Every text on the homepage. Switch the language at the top right for Spanish. Services and Work have their own sections. To highlight a word: [word] puts it in a blue box, *word* makes it italic, **word** makes it bold, __word__ underlines it.',
  },
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: tabs.map((tab) => ({
        label: tab,
        fields: homeFields
          .filter((f) => f.tab === tab)
          .map(
            (f): Field =>
              f.long
                ? { name: f.name, label: f.label, type: 'textarea', localized: true }
                : { name: f.name, label: f.label, type: 'text', localized: true },
          ),
      })),
    },
  ],
}
