export default [
    {
        path: '/login',
        children: [
            {
                path: 'login',
                name: 'login',
                component: () => import('../Pages/LoginPage.vue'),
            },
        ],
    },
    {
        path: '/home',
        children: [
            {
                path: 'home',
                name: 'home',
                component: () => import('../Pages/Home.vue'),
            },
        ],
    },
];
