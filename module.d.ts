import Buffer from 'bare-buffer'
import { type CompressDiagnostic, type CompressOptions } from '.'

interface CompressModuleOptions extends CompressOptions {
  /**
   * The type of the module, as a bundle header would record it. Defaults to the type its extension
   * implies.
   */
  type?: string | null
}

interface CompressModuleResult {
  /** The compressed source, or the source as it was for a file that is not compressed. */
  source: Buffer
  /** The extension to store the module with, which is that of `url`. */
  extension: string
}

/**
 * Compress the module at `url` with `source`, as `compress()` compresses a module of a bundle. A
 * file that a bundle would leave untouched is returned as it is.
 * @throws {SyntaxError} the module cannot be parsed. The error has a `diagnostics` property listing
 * every problem found.
 */
declare function compressModule(
  url: URL | string,
  source: Buffer | Uint8Array | string,
  opts?: CompressModuleOptions
): CompressModuleResult

declare namespace compressModule {
  export { type CompressModuleOptions, type CompressModuleResult, type CompressDiagnostic }
}

export = compressModule
