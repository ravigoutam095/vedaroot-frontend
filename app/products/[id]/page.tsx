import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_PRODUCTS, getProductById } from "@/data/botanicals";
import ProductDetailView from "@/components/ProductDetailView";

interface ProductPageProps {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export function generateStaticParams() {
  return ALL_PRODUCTS.map((p) => ({
    id: p.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Product Not Found — VedaRoot Botanicals",
    };
  }

  return {
    title: `${product.name} (${product.botanicalName}) — VedaRoot Botanicals`,
    description: `${product.tagline}. Harvested in ${product.origin}. 100% pure Ayurvedic botanical powder.`,
    openGraph: {
      title: `${product.name} — VedaRoot Botanicals`,
      description: product.tagline,
      images: [{ url: product.detailImage || product.image }],
    },
  };
}

function ProductDetailSkeleton() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EB] text-[#1C221E] animate-pulse">
      <div className="bg-[#F2EDE0] border-b border-[#DDD6C6] py-2 sm:py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-4 w-48 bg-[#DDD6C6]/60 rounded" />
        </div>
      </div>
      <main className="flex-1 py-5 sm:py-7 lg:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-5 space-y-3.5">
              <div className="relative aspect-square w-full max-w-[340px] sm:max-w-[420px] mx-auto lg:mx-0 rounded-2xl bg-white border border-[#DDD6C6] p-4 flex items-center justify-center" />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-2 border-b border-[#DDD6C6]/80 pb-3">
                <div className="h-3 w-32 bg-[#C49A5A]/30 rounded" />
                <div className="h-8 sm:h-10 w-2/3 bg-[#214B35]/20 rounded" />
                <div className="h-4 w-1/2 bg-[#56645B]/20 rounded" />
              </div>
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-[#C49A5A]/30 space-y-3">
                <div className="h-8 w-28 bg-[#214B35]/20 rounded" />
                <div className="h-10 w-full bg-[#214B35]/10 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

async function ProductContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} />;
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}
