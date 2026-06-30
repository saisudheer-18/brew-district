import { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card.jsx';
import Button from '../../../components/ui/Button.jsx';
import ImageModal from '../../../components/common/ImageModal.jsx';

export default function HomePage() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <div className="space-y-16">
        <section className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">Premium coffee moments</p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Crafted coffee experiences for every table and every mood.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Discover the Brew District collection, curated for customers and hospitality operators who value elegance, consistency, and exceptional quality.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button as={Link} to="/products">Explore the menu</Button>
              <Button variant="outline" as={Link} to="/about">Learn more</Button>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <Card className="bg-brand-50 p-6 text-slate-900">
                <h2 className="text-lg font-semibold">Our signature roast</h2>
                <p className="mt-3 text-sm text-slate-600">A warm, premium blend created for every mood.</p>
              </Card>
              <Card className="bg-brand-50 p-6 text-slate-900">
                <h2 className="text-lg font-semibold">Sustainable packaging</h2>
                <p className="mt-3 text-sm text-slate-600">Designed to match the Brew District brand and protect every cup.</p>
              </Card>
            </div>
          </div>
          <div className="space-y-6">
            <Card className="overflow-hidden p-0">
              <img 
                src="/images/Brew District coffee branding mockup.png" 
                alt="Brew District coffee branding" 
                className="h-96 w-full object-cover cursor-pointer" 
                onClick={() => openModal("/images/Brew District coffee branding mockup.png")}
              />
            </Card>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="overflow-hidden p-0">
                <img 
                  src="/images/Brew District sustainable coffee packaging design.png" 
                  alt="Sustainable packaging" 
                  className="h-44 w-full object-cover cursor-pointer"
                  onClick={() => openModal("/images/Brew District sustainable coffee packaging design.png")}
                />
              </Card>
              <Card className="overflow-hidden p-0">
                <img 
                  src="/images/Brew District takeaway bag mockup.png" 
                  alt="Takeaway bag branding" 
                  className="h-44 w-full object-cover cursor-pointer" 
                  onClick={() => openModal("/images/Brew District takeaway bag mockup.png")}
                />
              </Card>
            </div>
          </div>
        </section>
      </div>
      <ImageModal imageUrl={selectedImage} alt="Brew District" onClose={closeModal} />
    </>
  );
}
