// 16-bit numbers as deflated bytes and back.
const through = async (bytes, stream) => new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer();
export const packWords = async (words) => new Uint8Array(await through(words, new CompressionStream("deflate-raw")));
export const unpackWords = async (bytes) => new Uint16Array(await through(bytes, new DecompressionStream("deflate-raw")));
