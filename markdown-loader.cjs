module.exports = function markdownLoader(source) {
  return `export default ${JSON.stringify(source)}`
}
