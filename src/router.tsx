import { Suspense, lazy } from "react";
import {
  createBrowserRouter,
  Navigate,
  Outlet,
  ScrollRestoration,
  useLocation,
} from "react-router";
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
const AdminQuotes = lazy(() => import("@/pages/admin/Quotes"));
const AdminSettings = lazy(() => import("@/pages/admin/Settings"));

function AdminFallback() {
  return (
    <div className="min-h-screen bg-paper-50 px-4 py-12">
      <div className="mx-auto max-w-6xl space-y-4">
        <Skeleton className="h-10 w-56" />
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
  );
}

function RootLayout() {
  const { pathname } = useLocation();
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return (
      <div className="min-h-screen bg-paper-50 text-carbon-950">
        <Outlet />
        <ScrollRestoration />
      </div>
    );
  }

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

/**
 * Layout dedicado para /admin/*: evita mezclar la navegación, pie de página
 * y Lenis de la tienda pública, y garantiza un único landmark <main>.
 */
function AdminShellLayout() {
  return (
    <div className="min-h-screen bg-paper-50 text-carbon-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-brand-500 focus:px-4 focus:text-sm focus:font-bold focus:text-carbon-950 focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>
      <Outlet />
      <ScrollRestoration />
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/admin",
    element: <AdminShellLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<AdminFallback />}>
            <AdminDashboard />
          </Suspense>
        ),
      },
      {
        path: "login",
        element: (
          <Suspense fallback={<AdminFallback />}>
            <AdminLogin />
          </Suspense>
        ),
      },
      {
        path: "productos",
        element: (
          <Suspense fallback={<AdminFallback />}>
            <AdminProducts />
          </Suspense>
        ),
      },
      {
        path: "productos/:id",
        element: (
          <Suspense fallback={<AdminFallback />}>
            <AdminProductEdit />
          </Suspense>
        ),
      },
      {
        path: "categorias",
        element: (
          <Suspense fallback={<AdminFallback />}>
            <AdminCategories />
          </Suspense>
        ),
      },
      {
        path: "cotizaciones",
        element: (
          <Suspense fallback={<AdminFallback />}>
            <AdminQuotes />
          </Suspense>
        ),
      },
      {
        path: "ajustes",
        element: (
          <Suspense fallback={<AdminFallback />}>
            <AdminSettings />
          </Suspense>
        ),
      },
      {
        path: "*",
        element: <Navigate to="/admin" replace />,
      },
    ],
  },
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
      { path: "*", element: <NotFound /> },
    ],
  },
]);
