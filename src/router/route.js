export default [
  {
    path: "/",
    component: () => import(/* webpackChunkName: "home" */ "@/components/loading-screen.vue"),
    name: "Loading Screen"
  },
  {
    path: "/login",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/authentication/login.vue"),
    name: "Login"
  },
  {
    path: "/sign-up",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/authentication/sign-up.vue"),
    name: "Sign Up"
  },
  {
    path: "/set-password",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/authentication/set-password.vue"),
    name: "Set Password"
  },
  {
    path: "/business-type",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/authentication/business-type.vue"),
    name: "Business Type"
  },
  {
    path: "/set-id-number",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/authentication/set-id-number.vue"),
    name: "ID Number"
  },
  {
    path: "/industry-type",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/authentication/industry-type.vue"),
    name: "Industry Type"
  },
  {
    path: "/products",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/products/index.vue"),
    name: "Products"
  },
  {
    path: "/product/:id",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/products/details/detail"),
    name: "Products Details Version 2",
    meta: {
      private: true
    }
  },
  {
    path: "/privacy-policy",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/privacy-policy/index.vue"),
    name: "Privacy Policy Version 2"
  },
  {
    path: "/cart",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/cart/list.vue"),
    name: "Cart V2",
    meta: {
      private: true
    }
  },
  {
    path: "/checkout",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/checkout/checkout-details.vue"),
    name: "Checkout V2",
    meta: {
      private: true
    }
  },
  {
    path: "/my-orders",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/orders/my-order.vue"),
    name: "My Order Version 2",
    meta: {
      private: true
    }
  },
  {
    path: "/my-orders/:id",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/orders/details.vue"),
    name: "Order Detail Version 2",
    meta: {
      private: true
    }
  },
  {
    path: "/paytabs/success",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/checkout/paytabs-success.vue"),
    name: "Paytabs Redirect Success",
    meta: {
      private: true
    }
  },
  {
    path: "/paytabs/failed",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/checkout/paytabs-failed.vue"),
    name: "Paytabs Redirect Failed",
    meta: {
      private: true
    }
  },
  {
    path: "/track-order/:id",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/orders/tracker/details.vue"),
    name: "Track Order",
    meta: {
      private: true
    }
  },
  {
    path: "/my-account",
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/account/index.vue"),
    name: "My Account Version 2",
    meta: {
      private: true
    }
  },
  {
    path: '/:catchAll(.*)*',
    component: () =>
      import(/* webpackChunkName: "account" */ "@/components/page-error/404.vue"),
    name: "404"
  }
]
