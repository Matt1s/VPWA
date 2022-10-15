const routes = [
  {
    path: "/",
    component: () => require("src/layouts/TopbarLayout.vue"),
    children: [{ path: "", component: () => require("pages/IndexPage.vue") }],
  },
  // Login Layout
  {
    path: "/login",
    component: () => require("src/layouts/SimpleLayout.vue"),
    children: [{ path: "", component: () => require("pages/LoginPage.vue") }],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: "/:catchAll(.*)*",
    component: () => require("pages/ErrorNotFound.vue"),
  },
];

export default routes;
