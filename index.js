const Bundle = require('bare-bundle')
const binding = require('#binding')
const resolveOptions = require('./lib/options')
const { createError } = require('./lib/errors')

module.exports = function compress(bundle, opts = {}) {
  const { flags, target, pairs } = resolveOptions(opts)

  if (!Bundle.isBundle(bundle)) bundle = Bundle.from(bundle)

  const input = bundle.toBuffer()

  const result = binding.compress(
    input.buffer,
    input.byteOffset,
    input.byteLength,
    flags,
    target,
    pairs
  )

  if (result.diagnostics) {
    throw createError(result.diagnostics, (url) => bundle.read(url))
  }

  return Bundle.from(Buffer.from(result.buffer))
}
