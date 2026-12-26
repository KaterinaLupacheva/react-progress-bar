const typescript = require("@rollup/plugin-typescript");
const pkg = require("./package.json");

module.exports = {
  input: "src/index.tsx",
  output: [
    {
      file: pkg.main,
      format: "cjs",
      exports: "named",
      sourcemap: true,
      strict: false,
    },
  ],
  plugins: [typescript()],
  external: ["react", "react-dom"],
};
