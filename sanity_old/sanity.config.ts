import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {presentationTool} from 'sanity/presentation'
import {codeInput} from '@sanity/code-input'

const plugins = [structureTool(), visionTool(), codeInput()]

if (process.env.NODE_ENV === 'development') {
  plugins.push(
    presentationTool({
      previewUrl: {
        origin: 'http://localhost:3000',
        preview: '/',
      },
    }),
  )
}

export default defineConfig({
  name: 'default',
  title: 'Portfolio',

  projectId: 'deoeja1q',
  dataset: 'production',

  plugins,

  schema: {
    types: schemaTypes,
  },
})
