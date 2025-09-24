// src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-50 min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold text-gray-800">ShopSmart</h1>
      <p className="mt-4 text-gray-600 max-w-md text-center">
        The best deals on fashion, electronics, and more. Shop with confidence.
      </p>
      <div className="mt-6 flex gap-4">
        <a href="/products" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Browse Products
        </a>
        <a href="/contact" className="px-6 py-3 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400">
          Contact Us
        </a>
      </div>
    </main>
  );
}
