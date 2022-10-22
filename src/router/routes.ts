import { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/ToolbarLayout.vue'),
    children: [
      { path: '/channel-1', component: () => import('pages/ChatPage.vue') },
      { path: '/channel-2', component: () => import('pages/ChatPage.vue') },
      { path: '/channel-3', component: () => import('pages/ChatPage.vue') },
      { path: '/channel-4', component: () => import('pages/ChatPage.vue') },
      { path: '/channel-5', component: () => import('pages/ChatPage.vue') },
    ],
  },
  {
    path: '/login',
    component: () => import('layouts/SimpleLayout.vue'),
    children: [{ path: '', component: () => import('pages/LoginPage.vue') }],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
