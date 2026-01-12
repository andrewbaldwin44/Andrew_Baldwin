import {defineField, defineType} from 'sanity'

export const testimonialType = defineType({
  name: 'testimonial',
  type: 'document',
  fields: [
    defineField({
      name: 'student',
      type: 'string',
    }),
    defineField({
      name: 'studentImage',
      type: 'image',
    }),
    defineField({
      name: 'feedback',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'language',
      type: 'string',
    }),
    defineField({
      name: 'source',
      type: 'string',
    }),
    defineField({
      name: 'timestamp',
      type: 'datetime',
    }),
  ],
})
