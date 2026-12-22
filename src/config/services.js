/**
 * Services shown in the "Our Services" section, in scroll order.
 *
 * image     - photo shown on the service's card (any file under public/)
 * focus     - the part of the photo to keep in view when it is cropped:
 *             [x, y] from 0 to 1, measured from the left and from the top
 */
export const services = [
  {
    id: 'custom',
    title: 'Custom Tattoos',
    description:
      'Unique designs tailored to your vision. We work with you to create original artwork that reflects your story.',
    image: '/assets/images/tattoos/realism/realism-7.jpeg',
    focus: [0.5, 0.42],
  },
  {
    id: 'fine-line',
    title: 'Fine Line',
    description: 'Delicate, precise linework perfect for minimalist designs and intricate details.',
    image: '/assets/images/tattoos/fine-line/fine-line-7.jpeg',
    focus: [0.5, 0.55],
  },
  {
    id: 'blackwork',
    title: 'Blackwork',
    description: 'Bold geometric and abstract designs using solid black ink for striking visual impact.',
    image: '/assets/images/tattoos/black-work/black-work-3.jpeg',
    focus: [0.5, 0.45],
  },
  {
    id: 'band',
    title: 'Band Tattoos',
    description: 'Armbands and wrist bands that wrap the arm, from bold solid black to patterned and symbolic designs.',
    image: '/assets/images/tattoos/black-work/black-work-6.jpeg',
    focus: [0.5, 0.45],
  },
  {
    id: 'color',
    title: 'Color Tattoos',
    description: 'Vibrant, long-lasting color work that brings your design to life with rich pigments.',
    image: '/assets/images/tattoos/color/color-1.jpeg',
    focus: [0.45, 0.45],
  },
  {
    id: 'realism',
    title: 'Realism',
    description: 'Photorealistic tattoos that capture every detail with stunning accuracy.',
    image: '/assets/images/tattoos/potrait/potrait-4.jpeg',
    focus: [0.5, 0.42],
  },
  {
    id: 'cover-ups',
    title: 'Cover-ups',
    description: 'Transform existing tattoos into new designs with expert cover-up techniques.',
    image: '/assets/images/tattoos/cover-up/coverup-1.jpeg',
    focus: [0.5, 0.5],
  },
]
