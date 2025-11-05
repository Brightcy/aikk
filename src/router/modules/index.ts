
const remainingRouter = [
    {
        path: '/',
        name:'layout',
        redirect: '/aichatm',
        component:()=>import('@/components/layout/index.vue'),
        meta:{
            title: 'layout',
        },
        children: [
            {
                path:'/home',
                name:'Home',
                component:()=>import('@/views/home/index.vue'),
                meta:{
                    title: 'Home',
                    keepAlive:true,
                },
            },
               {
                path:'/aichatm',
                name:'aichatm',
                component:()=>import('@/views/aichatm/index.vue'),
                meta:{
                    title: 'AiPOCht',
                },
            },

        ]
    },
    {
        path:'/generate',
        name:'generate',
        component:()=>import('@/views/generate/index.vue'),
        meta:{
            title: 'generate',

        },
    },
     {
        path:'/WenshengMusic',
        name:'WenshengMusic',
        component:()=>import('@/views/WenshengMusic/index.vue'),
        meta:{
            title: 'WenshengMusic',

        },
    },
 {
        path:'/WenshengVideo',
        name:'WenshengVideo',
        component:()=>import('@/views/WenshengVideo/index.vue'),
        meta:{
            title: 'WenshengVideo',

        },
    },

    {
        path:'/AboutUs',
        name:'AboutUs',
        component:()=> import('@/views/agreement/AboutUs/index.vue'),
        meta:{
            title: 'AboutUs',
            keepAlive:false,
        }
    },
    {
        path:'/Privacy',
        name:'Privacy',
        component:()=> import('@/views/agreement/Privacy/index.vue'),
        meta:{
            title: 'Privacy',

        }
    },
  {
        path:'/Refund',
        name:'Refund',
        component:()=> import('@/views/agreement/Refund/index.vue'),
        meta:{
            title: 'Refund',

        }
    },

    {
        path:'/Service',
        name:'Service',
        component:()=> import('@/views/agreement/Service/index.vue'),
        meta:{
            title: 'Service',

        }
    },

  {
        path:'/Contact',
        name:'Contact',
        component:()=> import('@/views/agreement/Contact/index.vue'),
        meta:{
            title: 'Contact',

        }
    },



    {
        path:'/login',
        name:'login',
        component:()=>import('@/views/reglogin/login/index.vue'),
        meta:{
            title: 'login',

        }
    },
    {
        path:'/register',
        name:'register',
        component:()=>import('@/views/reglogin/register/index.vue'),
        meta:{
            title: 'register',

        }
    },

]
export  default  remainingRouter