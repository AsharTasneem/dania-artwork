import type { GlobalConfig } from 'payload'
import { isStaff } from '../lib/auth-utils'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header & Brand Assets',
  admin: {
    group: 'Site Layout',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => isStaff(user),
  },
  fields: [
    {
      name: 'brandName',
      type: 'text',
      label: 'Brand Name / Heading',
      admin: {
        description: 'Header brand title displayed next to the logo (e.g. "DANIA\'S PAINT BRUSH"). Leave empty to hide.',
      },
    },
    {
      name: 'tagline',
      type: 'text',
      label: 'Studio Tagline / Subtitle',
      admin: {
        description: 'Artisanal studio tagline displayed under the brand title (e.g. "ARTISANAL STUDIO"). Leave empty to hide.',
      },
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'High-resolution brand logo (e.g. upscaled Dania watercolor palette & brushes logo).',
      },
    },
    {
      name: 'showLogoImage',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Show the logo picture beside the handwritten brand name.' },
    },
    {
      name: 'overlayOnHome',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: 'Show the header see-through over the homepage hero.' },
    },
    {
      name: 'showAnnouncement',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Toggle display of the top announcement bar.',
      },
    },
  ],
}
