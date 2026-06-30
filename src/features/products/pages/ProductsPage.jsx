import { useMemo, useState } from "react";
import Button from "../../../components/ui/Button.jsx";
import { menuData } from "../../../mocks/products.js";

const categories = ["All", ...new Set(menuData.map((item) => item.category))];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("name-asc");

  const filteredProducts = useMemo(() => {
    let products =
      activeCategory === "All"
        ? [...menuData]
        : menuData.filter((item) => item.category === activeCategory);

    switch (sortOrder) {
      case "name-asc":
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "name-desc":
        products.sort((a, b) => b.name.localeCompare(a.name));
        break;

      case "price-asc":
        products.sort((a, b) => (a.price || a.reg) - (b.price || b.reg));
        break;

      case "price-desc":
        products.sort((a, b) => (b.price || b.reg) - (a.price || a.reg));
        break;

      default:
        break;
    }

    return products;
  }, [activeCategory, sortOrder]);

  const groupedProducts = filteredProducts.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }

    acc[item.category].push(item);

    return acc;
  }, {});

  return (
    <div className="space-y-12">

      {/* Hero Image */}

      <div className="overflow-hidden rounded-3xl shadow-xl">
        <img
          src="images/Brew District coffee menu layout.png"
          alt="Brew District Menu"
          cclassName="w-full h-auto rounded-3xl shadow-xl object-contain"
        />
      </div>

      {/* Heading */}

      <div className="text-center">

        <p className="uppercase tracking-[0.25em] text-sm text-brand-600">
          MENU
        </p>

        <h1 className="mt-3 font-display text-5xl font-bold text-slate-900">
          Brew District Menu
        </h1>

        <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
          Fresh ingredients. Cozy ambience. Great memories. Every menu item is
          carefully crafted to deliver a premium coffee experience.
        </p>

      </div>

      {/* Categories */}

      <div className="flex flex-wrap justify-center gap-3">

        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </Button>
        ))}

      </div>

      {/* Sort */}

      <div className="flex justify-end">

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2"
        >
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>
          <option value="price-asc">Price (Low → High)</option>
          <option value="price-desc">Price (High → Low)</option>
        </select>

      </div>

      {/* Menu Tables */}

      <div className="space-y-10">

        {Object.entries(groupedProducts).map(([category, items]) => (

          <div
            key={category}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg"
          >

            <div className="bg-brand-700 px-6 py-4">

              <h2 className="text-2xl font-bold text-white">
                {category}
              </h2>

            </div>

            <table className="w-full border-collapse">

              <thead>

                <tr className="bg-brand-50">

                  <th className="px-6 py-4 text-left">
                    Menu Item
                  </th>

                  <th className="px-6 py-4 text-center">
                    Size
                  </th>

                  <th className="px-6 py-4 text-right">
                    Price
                  </th>

                </tr>

              </thead>

              <tbody>

                {items.map((item) => (

                  <tr
                    key={item.id}
                    className="border-t hover:bg-brand-50 transition"
                  >

                    <td className="px-6 py-5">

                      <div className="font-semibold text-slate-900">
                        {item.name}
                      </div>

                      {item.description && (
                        <div className="mt-1 text-sm text-slate-500">
                          {item.description}
                        </div>
                      )}

                    </td>

                    <td className="px-6 py-5 text-center text-slate-600">
                      {item.size || "Regular"}
                    </td>

                    <td className="px-6 py-5 text-right font-bold text-brand-700">
                      ₹{item.price || item.reg}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        ))}

      </div>

    </div>
  );
}