import eslintConfigPrettier from 'eslint-config-prettier';
import { baseConfig, frontendConfig } from '../../eslint.config.js';

export default [...baseConfig, ...frontendConfig, eslintConfigPrettier];
