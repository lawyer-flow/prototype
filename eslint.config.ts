import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import hooks from 'eslint-plugin-react-hooks'

export default tseslint.config(js.configs.recommended, ...tseslint.configs.recommended, {
  files: ['**/*.ts', '**/*.tsx'],
  plugins: { 'react-hooks': hooks },
  rules: {
    ...hooks.configs.flat.recommended.rules,
    'react-hooks/exhaustive-deps': 'error',
    'no-restricted-syntax': [
      'error',
      {
        selector:
          'JSXAttribute[name.name=/^on[A-Z]/] > JSXExpressionContainer > :matches(ArrowFunctionExpression, FunctionExpression)',
        message: 'Define a named event handler outside the JSX.',
      },
    ],
  },
})
