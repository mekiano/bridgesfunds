// Real photos are .jpg; the rest are drawings.
const photos = ['classroom', 'coding', 'graduation', 'study', 'books']

export const image = (name) => `/images/${name}.${photos.includes(name) ? 'jpg' : 'svg'}`
