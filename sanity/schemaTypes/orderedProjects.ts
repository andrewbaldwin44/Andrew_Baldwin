import {defineField, defineType} from 'sanity'

export const orderedProjectsType = defineType({
  name: 'orderedProjects',
  type: 'document',
  fields: [
    defineField({
      name: 'projects',
      type: 'array',
      of: [{type: 'reference', to: {type: 'project'}}],
    }),
  ],
  preview: {
    prepare: () => ({
      title: 'Projects',
    }),
  },
})
