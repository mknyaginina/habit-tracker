import eslintConfigPrettier from 'eslint-config-prettier';
import { baseConfig, backendConfig } from '../../eslint.config.js';

export default [...baseConfig, ...backendConfig, eslintConfigPrettier];
