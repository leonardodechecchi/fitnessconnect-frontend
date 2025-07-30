import { components, paths } from '../../shared/api/types';

export type LoginInput = components['schemas']['Login Input'];

export type LoginResponse =
  paths['/auth/login']['post']['responses']['200']['content']['application/json'];
