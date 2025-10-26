type PublicRoutes = {
  login: string;
  "shared-tournament": string;
};

export type Roles = 'ADMIN' | 'PLAYER'

type AppRoutes = {
  ADMIN: string[];
  PLAYER: string[];
  public: PublicRoutes;
};

export const APP_ROUTES: AppRoutes = {
  ADMIN: [
    '/dashboard',
    '/teste',
    '/tournament',
  ],
  PLAYER: [
    '/dashboard',
    '/my-games',
    '/tournament',
  ],
  public: {
    login: '/',
    'shared-tournament': '/shared-tournament'
  }
}