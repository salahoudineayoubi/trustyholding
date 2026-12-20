const path = require("path")

const aliases = ["assets", "components", "constants", "contexts", "hooks", "layouts", "navigations", "pages", "utils", "apollo", "theme"]

module.exports = {
  webpack: {
    alias: Object.fromEntries(aliases.map((a) => [`@${a}`, path.resolve(__dirname, `src/${a}`)]))
  },
  jest: {
    configure: (jestConfig) => {
      jestConfig.moduleNameMapper = {
        ...jestConfig.moduleNameMapper,
        ...Object.fromEntries(aliases.map((a) => [`^@${a}/(.*)$`, `<rootDir>/src/${a}/$1`]))
      }
      return jestConfig
    }
  }
}
