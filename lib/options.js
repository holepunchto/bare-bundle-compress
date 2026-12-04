const binding = require('#binding')

const targets = new Set([
  'es2015',
  'es2016',
  'es2017',
  'es2018',
  'es2019',
  'es2020',
  'es2021',
  'es2022',
  'es2023',
  'es2024',
  'esnext'
])

module.exports = function resolveOptions(opts = {}) {
  const {
    whitespace = true,
    comments = true,
    mangle = true,
    compress = true,
    keepNames = true,
    target = 'esnext',
    defines = {}
  } = opts

  if (!targets.has(target)) throw new TypeError(`Unknown target '${target}'`)

  let flags = 0

  if (whitespace) flags |= binding.WHITESPACE
  if (comments) flags |= binding.COMMENTS
  if (mangle) flags |= binding.MANGLE
  if (compress) flags |= binding.COMPRESS
  if (keepNames) flags |= binding.KEEP_NAMES

  const pairs = []

  for (const [key, value] of Object.entries(defines)) pairs.push(key, value)

  return { flags, target, pairs }
}
