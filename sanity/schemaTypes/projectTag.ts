import {defineField, defineType} from 'sanity'

const removeSpecialCharacters = (string) => string.replace(/[^\w\s]/gi, '')

export const projectTagType = defineType({
  name: 'projectTag',
  type: 'document',
  fields: [
    defineField({
      name: 'tag',
      type: 'localeString',
    }),
    defineField({
      name: 'icon',
      type: 'image',
    }),
    defineField({
      name: 'projectTagId',
      type: 'slug',
      options: {
        source: 'tag',
        slugify: (tag) => removeSpecialCharacters(tag.en).toLowerCase().replace(/\s+/g, '-'),
      },
    }),
  ],
  preview: {
    select: {
      title: 'tag',
      icon: 'icon',
    },
    prepare: ({title, icon}) => ({
      title: title ? title['en'] : null,
      media: icon,
    }),
  },
})
