import {defineField, defineType} from 'sanity'

export const projectType = defineType({
  name: 'project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'localeString',
    }),
    defineField({
      name: 'description',
      type: 'localeText',
    }),
    defineField({
      name: 'githubLink',
      type: 'string',
    }),
    defineField({
      name: 'demoLink',
      type: 'string',
    }),
    defineField({
      name: 'image',
      type: 'image',
    }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [{type: 'reference', to: {type: 'projectTag'}}],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      image: 'image',
    },
    prepare: ({title, image}) => ({
      title: title ? title['en'] : null,
      media: image,
    }),
  },
})
