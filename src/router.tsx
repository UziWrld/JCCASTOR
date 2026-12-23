import { Suspense, lazy } from "react";
import { createBrowserRouter, Outlet, ScrollRestoration } from "react-router";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { QuoteDrawer } from "@/components/quote/QuoteDrawer";
import { RouteErrorBoundary } from "@/components/layout/RouteErrorBoundary";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Skeleton } from "@/components/ui/skeleton";
import { Home } from "@/pages/Home";
import { Catalog } from "@/pages/Catalog";
import { ProductDetail } from "@/pages/ProductDetail";
import { QuotePage } from "@/pages/QuotePage";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";
import { Terms } from "@/pages/Terms";
import { NotFound } from "@/pages/NotFound";

// Admin cargado de forma diferida para no afectar el bundle público
const AdminLogin = lazy(() => import("@/pages/admin/Login"));
const AdminDashboard = lazy(() => import("@/pages/admin/Dashboard"));
const AdminProducts = lazy(() => import("@/pages/admin/Products"));
const AdminProductEdit = lazy(() => import("@/pages/admin/ProductEdit"));
const AdminCategories = lazy(() => import("@/pages/admin/Categories"));
const AdminSettings = lazy(() => import("@/pages/admin/Settings"));

function AdminFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 space-y-4">
      <Skeleton className="h-10 w-56" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-paper-50 text-carbon-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-brand-500 focus:px-4 focus:text-sm focus:font-bold focus:text-carbon-950 focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <MobileBar />
      <QuoteDrawer />
      <SmoothScroll />
      <ScrollRestoration />
    </div>
  );
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/catalogo", element: <Catalog /> },
      { path: "/categoria/:slug", element: <Catalog /> },
      { path: "/producto/:slug", element: <ProductDetail /> },
      { path: "/cotizar", element: <QuotePage /> },
      { path: "/nosotros", element: <About /> },
      { path: "/contacto", element: <Contact /> },
      { path: "/terminos", element: <Terms /> },
      {
        path: "/admin/login",
        element: (
          <Suspense fallback={<AdminFallback />}>
            <AdminLogin />
          </Suspense>
        ),
      },
      {
        path: "/admin",
        element: (
          <Suspense fallback={<AdminFallback />}>
            <AdminDashboard />
          </Suspense>
        ),
      },
      {
        path: "/admin/productos",
        element: (
          <Suspense fallback={<AdminFallback />}>
            <AdminProducts />
          </Suspense>
        ),
      },
      {
        path: "/admin/productos/:id",
        element: (
          <Suspense fallback={<AdminFallback />}>
            <AdminProductEdit />
          </Suspense>
        ),
      },
      {
        path: "/admin/categorias",
        element: (
          <Suspense fallback={<AdminFallback />}>
            <AdminCategories />
          </Suspense>
        ),
      },
      {
        path: "/admin/ajustes",
        element: (
          <Suspense fallback={<AdminFallback />}>
            <AdminSettings />
          </Suspense>
        ),
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
