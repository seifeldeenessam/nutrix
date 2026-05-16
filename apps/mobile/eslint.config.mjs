import { config } from '@repo/eslint-config/react-internal';

export default [...config, { rules: { '@typescript-eslint/no-require-imports': 'off' } }];
