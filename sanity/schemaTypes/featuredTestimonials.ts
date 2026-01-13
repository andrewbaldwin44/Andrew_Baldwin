import {defineField, defineType} from 'sanity'

export const featuredTestimonialsType = defineType({
  name: 'featuredTestimonials',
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
      name: 'testimonials',
      type: 'array',
      of: [{type: 'reference', to: {type: 'testimonial'}}],
    }),
  ],
  preview: {
    select: {
      title: 'header',
    },
    prepare: ({title}) => ({
      title: title ? title['en'] : null,
    }),
  },
})
