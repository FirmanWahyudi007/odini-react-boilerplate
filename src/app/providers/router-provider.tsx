import {
  RouterProvider,
  createRouter,
  createRootRoute,
  createRoute,
  Outlet
} from "@tanstack/react-router";

// 1. Root route: jadi "kerangka" utama app
const rootRoute = createRootRoute({
  component: RootLayout
});

// 2. Route untuk halaman utama (sementara placeholder)
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: IndexPage
});

// 3. Route untuk auth (misal login) - nanti kita sambungkan ke fitur auth
const authRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "auth",
  component: AuthLayout
});

const loginRoute = createRoute({
  getParentRoute: () => authRoute,
  path: "login",
  component: LoginPage
});

// 4. Susun tree route
const routeTree = rootRoute.addChildren([authRoute.addChildren([loginRoute]), indexRoute]);

// 5. Buat instance router
const router = createRouter({
  routeTree
});

// 6. Augment type bawaan TanStack Router
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// 7. Provider yang dipakai di App.tsx
export const AppRouterProvider = () => {
  return <RouterProvider router={router} />;
};

/**
 * ================
 * COMPONENT PLACEHOLDER
 * (sementara, nanti kita ganti pakai layout & page beneran dari features)
 * ================
 */

function RootLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      {/* Di sini nanti bisa kita ganti jadi AppLayout (navbar, sidebar, dsb) */}
      <Outlet />
    </div>
  );
}

function IndexPage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="mb-2 text-2xl font-semibold">Odini React Boilerplate</h1>
        <p className="text-sm text-slate-500">
          Router sudah jalan. Nanti halaman ini diganti jadi dashboard / landing.
        </p>
      </div>
    </main>
  );
}

function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 dark:bg-slate-900">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg dark:bg-slate-950">
        <Outlet />
      </div>
    </div>
  );
}

function LoginPage() {
  return (
    <div>
      <h2 className="mb-2 text-lg font-semibold">Login (placeholder)</h2>
      <p className="text-sm text-slate-500">
        Nanti halaman ini diganti dengan Formik + Yup dari feature <code>auth</code>.
      </p>
    </div>
  );
}
