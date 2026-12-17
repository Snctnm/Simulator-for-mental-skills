import stylistic from "@stylistic/eslint-plugin";

export default [
    {
        files: ["**/*.js"],
        plugins: {
            "@stylistic": stylistic
        },
        rules: {
            "@stylistic/semi": ["error", "always"],
            "@stylistic/quotes": ["error", "double"],
            "@stylistic/indent": ["error", 4],
            "@stylistic/key-spacing": ["error", { afterColon: true }],
            "@stylistic/space-infix-ops": "error",
            "@stylistic/comma-spacing": ["error", { before: false, after: true }],
            "@stylistic/keyword-spacing": "error",
            "@stylistic/space-before-function-paren": ["error", "always"],
            "@stylistic/space-in-parens": ["error", "never"],
            "@stylistic/eol-last": ["error", "always"],
            "@stylistic/no-trailing-spaces": "error",
            "@stylistic/block-spacing": ["error", "always"]
        }
    }
];