import {defineField, defineType} from 'sanity'

export const contentType = defineType({
  name: 'content',
  type: 'document',
  fields: [
    defineField({
      name: 'header',
      type: 'localeString',
    }),
    defineField({
      name: 'body',
      type: 'localeText',
    }),
    defineField({
      name: 'url',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'header',
    },
    prepare: ({title}) => ({title: title ? title['en'] : null}),
  },
})
