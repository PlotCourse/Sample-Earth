// Used by "npm run lint".  The rule sets are typescript-eslint's "recommended" and "stylistic", both with type
// information.  The changes to them below are the ones the generated code relies on: each says why.  This file is
// yours to change (it is written once and then left alone unless you have not changed it).
import tseslint from "typescript-eslint";

export default tseslint.config(
    { ignores: ["dist/**", "dts/**", "node_modules/**", "eslint.config.js"] },
    ...tseslint.configs.recommendedTypeChecked,
    ...tseslint.configs.stylisticTypeChecked,
    {
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname
            }
        }
    },
    {
        rules: {
            // Generated base classes are full of methods that do nothing until a derived class overrides them.
            "@typescript-eslint/no-empty-function": "off",
            // "interface X extends BaseX {}" is how a dev-managed type is layered over a generated one, and a
            // broadcast with no observables or a message with no parameters is generated as an empty shape.
            "@typescript-eslint/no-empty-object-type": "off",
            // Parameters of methods that exist to be overridden are named for whoever overrides them.
            "@typescript-eslint/no-unused-vars": ["error", { args: "none" }],
            // Lit binds a listener given as @event=${this.method} to the element, which this rule does not know.
            "@typescript-eslint/unbound-method": "off",
            // Generated types spell a dictionary as an index signature: { [key: string]: T }
            "@typescript-eslint/consistent-indexed-object-style": ["error", "index-signature"],
            // ...and a dictionary is read with brackets: records["Name"]
            "@typescript-eslint/dot-notation": ["error", { allowIndexSignaturePropertyAccess: true }],
            // "if (x === undefined) { x = ... }" is left as it is written, and "||" on a string or a boolean is
            // deliberate: an empty string or false falls through to the alternative too.
            "@typescript-eslint/prefer-nullish-coalescing": ["error", { ignoreIfStatements: true, ignorePrimitives: { string: true, boolean: true } }]
        }
    },
    {
        // A generated file imports for every shape it can take, so one that is generated for a simpler shape can
        // have an import it does not use.
        files: ["**/*.generated.ts", "**/*.g.ts"],
        rules: {
            "@typescript-eslint/no-unused-vars": "off"
        }
    },
    {
        // The dev inspector edits values of any shape, so it works with "any" throughout.
        files: ["src/dev/**"],
        rules: {
            "@typescript-eslint/no-explicit-any": "off",
            "@typescript-eslint/no-unsafe-argument": "off",
            "@typescript-eslint/no-unsafe-assignment": "off",
            "@typescript-eslint/no-unsafe-call": "off",
            "@typescript-eslint/no-unsafe-member-access": "off",
            "@typescript-eslint/no-unsafe-return": "off"
        }
    }
);
