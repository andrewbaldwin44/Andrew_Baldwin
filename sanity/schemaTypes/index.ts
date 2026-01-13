import {localeString, localeText} from './types/localeString'
import {contentType} from './content'
import {projectType} from './project'
import {projectTagType} from './projectTag'
import {testimonialType} from './testimonial'
import {featuredTestimonialsType} from './featuredTestimonials'
import {orderedProjectsType} from './orderedProjects'

export const schemaTypes = [
  localeString,
  localeText,
  contentType,
  featuredTestimonialsType,
  orderedProjectsType,
  projectType,
  projectTagType,
  testimonialType,
]
