import React from 'react';
import { motion } from 'framer-motion';
import { imageData } from '../../../mocks/imageData';

const MenuSection = ({ title, items, isSubCategory = false }) => (
  <div className="mb-10">
    <h2 className={`text-center font-bold mb-6 ${isSubCategory ? 'text-2xl text-gray-700' : 'text-4xl text-gray-800'}`}>{title}</h2>
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white shadow-xl rounded-lg">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="py-3 px-6 text-left">Item</th>
            <th className="py-3 px-6 text-right">Price</th>
            {items.some(item => item.large) && <th className="py-3 px-6 text-right">Large</th>}
          </tr>
        </thead>
        <tbody className="text-gray-700">
          {items.map((item, index) => (
            <motion.tr 
              key={index}
              className="border-b border-gray-200 hover:bg-gray-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <td className="py-4 px-6 font-medium">{item.name}</td>
              <td className="py-4 px-6 text-right">{item.reg ? `₹${item.reg}` : item.price ? `₹${item.price}` : 'N/A'}</td>
              {items.some(i => i.large) && <td className="py-4 px-6 text-right">{item.large ? `₹${item.large}` : 'N/A'}</td>}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const BestSellersSection = ({ title, items }) => (
    <div className="mb-10">
      <h2 className="text-center font-bold mb-6 text-4xl text-gray-800">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {items.map((item, index) => (
          <motion.div 
            key={index} 
            className="bg-white p-4 rounded-lg shadow-lg text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <p className="font-semibold">{item.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
);

const MenuPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <div className="container mx-auto px-4 py-8">
        <motion.h1 
          className="text-5xl font-extrabold text-center text-gray-800 mb-4 tracking-wider"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Our Menu
        </motion.h1>
        <motion.div 
          className="w-full max-w-5xl mx-auto mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <img 
              src="/images/Brew District coffee menu layout.png" 
              alt="Brew District Menu" 
              className="w-full h-auto rounded-xl shadow-2xl"
          />
        </motion.div>

        {Object.entries(imageData).map(([mainCategory, data]) => {
          if (mainCategory === "BEST SELLERS") {
            return <BestSellersSection key={mainCategory} title={mainCategory} items={data} />;
          }
          if (mainCategory === "ADD-ONS") {
            return <MenuSection key={mainCategory} title={mainCategory} items={data} />;
          }
          if (mainCategory === "COMBOS") {
            return (
              <div key={mainCategory} className="mb-16">
                <h1 className="text-5xl font-extrabold text-center text-gray-800 mb-10">{mainCategory}</h1>
                {Object.entries(data).map(([subCategory, items]) => (
                  <MenuSection key={subCategory} title={subCategory} items={items} isSubCategory={true} />
                ))}
              </div>
            )
          }
          
          return (
            <div key={mainCategory} className="mb-16">
              <h1 className="text-5xl font-extrabold text-center text-gray-800 mb-10">{mainCategory}</h1>
              {Object.entries(data).map(([subCategory, items]) => (
                <MenuSection key={subCategory} title={subCategory} items={items} isSubCategory={true} />
              ))}
            </div>
          )
        })}

      </div>
    </div>
  );
};

export default MenuPage;
