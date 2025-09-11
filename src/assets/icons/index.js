const request = import.meta.glob('@/assets/icons/svg/*.svg', { eager: true })


const components = Object.keys(request).reduce((acc, key) => {
  acc[key.replace(/(\.\/svg\/|\.svg)/g, '')] = modules[key].default
  return acc
}, {})