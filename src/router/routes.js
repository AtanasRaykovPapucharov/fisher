const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('@/pages/HomePage.vue') },
      { path: 'rules', name: 'rules', component: () => import('@/pages/RulesPage.vue') },
      { path: 'new', name: 'new', component: () => import('@/pages/NewGamePage.vue') },
      { path: 'play', name: 'play', component: () => import('@/pages/PlayPage.vue') },
      { path: 'tackle', name: 'tackle', component: () => import('@/pages/TacklePage.vue') },
      { path: 'fish', name: 'fish', component: () => import('@/pages/FishGuidePage.vue') },
      { path: 'tips', name: 'tips', component: () => import('@/pages/TipsPage.vue') },
      { path: 'cards', name: 'cards', component: () => import('@/pages/CardsPage.vue') },
      { path: 'sheet', name: 'sheet', component: () => import('@/pages/SheetPage.vue') },
      { path: 'profile', name: 'profile', component: () => import('@/pages/ProfilePage.vue') }
    ]
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue')
  }
]

export default routes
