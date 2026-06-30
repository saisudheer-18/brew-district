import { useState } from "react";
import Card from "../../../components/ui/Card.jsx";

const galleryItems = [
  {
    title: "Logo Design & Visual Identity",
    description: "The core of the brand, representing our commitment to quality and elegance.",
    image: "/images/Logo Design & Visual Identity.png",
  },
  {
    title: "Main Logo",
    description: "A clean and modern logo for versatile application.",
    image: "/images/Main Logo.png",
  },
  {
    title: "Coffee cup branding in cozy cafe setting",
    description: "Showcasing the brand in a natural and inviting environment.",
    image: "/images/Coffee cup branding in cozy cafe setting.png",
  },
  {
    title: "Brew District coffee branding mockup",
    description: "A comprehensive mockup of our branding elements.",
    image: "/images/Brew District coffee branding mockup.png",
  },
  {
    title: "Brew District day and night mockup",
    description: "Our branding adapted for different times of the day.",
    image: "/images/Brew District day and night mockup.png",
  },
  {
    title: "Coffee cup sleeve branding mockup",
    description: "Detailed view of our custom coffee cup sleeves.",
    image: "/images/Coffee cup sleeve branding mockup.png",
  },
  {
    title: "Brew District takeaway bag mockup",
    description: "Elegant and practical takeaway bags for our customers.",
    image: "/images/Brew District takeaway bag mockup.png",
  },
  {
    title: "Earthy cafe packaging mockup design",
    description: "Sustainable and earthy packaging for our products.",
    image: "/images/Earthy cafe packaging mockup design.png",
  },
  {
    title: "Brew District sustainable coffee packaging design",
    description: "Our commitment to sustainability reflected in our packaging.",
    image: "/images/Brew District sustainable coffee packaging design.png",
  },
  {
    title: "Coffee Bean Bag",
    description: "Premium packaging for our signature coffee beans.",
    image: "/images/Coffee Bean Bag.png",
  },
  {
    title: "Business Card Design",
    description: "Professional business cards for our team.",
    image: "/images/Business Card Design.png",
  },
  {
    title: "Letterhead Design",
    description: "Official letterhead for formal correspondence.",
    image: "/images/Letterhead Design.png",
  },
  {
    title: "Envelope Design",
    description: "Branded envelopes to complete our stationery set.",
    image: "/images/Envelope Design.png",
  },
  {
    title: "Invoice Design",
    description: "A clean and professional invoice template.",
    image: "/images/Invoice Design.png",
  },
  {
    title: "Quotation Template",
    description: "A clear and concise quotation template for our clients.",
    image: "/images/Quotation Template.png",
  },
  {
    title: "Brew District cafe receipt design",
    description: "A well-designed receipt for a complete customer experience.",
    image: "/images/Brew District cafe receipt design.png",
  },
  {
    title: "Brew District coffee menu layout",
    description: "An elegant and easy-to-read menu for our cafes.",
    image: "/images/Brew District coffee menu layout.png",
  },
  {
    title: "Brew District loyalty card mockup",
    description: "Rewarding our loyal customers with a beautifully designed card.",
    image: "/images/Brew District loyalty card mockup.png",
  },
  {
    title: "Premium coffee shop gift card design",
    description: "The perfect gift for any coffee lover.",
    image: "/images/Premium coffee shop gift card design.png",
  },
  {
    title: "Brew District employee ID card mockup",
    description: "Professional ID cards for our employees.",
    image: "/images/Brew District employee ID card mockup.png",
  },
  {
    title: "Brew District staff uniform mockup",
    description: "Smart and comfortable uniforms for our staff.",
    image: "/images/Brew District staff uniform mockup.png",
  },
  {
    title: "Coffee-themed brand sticker sheet design",
    description: "Fun and creative stickers for our fans.",
    image: "/images/Coffee-themed brand sticker sheet design.png",
  },
  {
    title: "Concept 2",
    description: "An alternative design concept for the brand.",
    image: "/images/Concept 2.png",
  },
];


export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        Brand Gallery
      </h1>
      <p className="mt-2 text-lg text-gray-600">
        A visual journey through the Brew District brand identity.
      </p>
      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {galleryItems.map((item) => (
          <div key={item.title} onClick={() => openModal(item.image)} className="cursor-pointer">
            <Card>
              <img src={item.image} alt={item.title} className="rounded-t-lg" />
              <div className="p-4">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-gray-600">{item.description}</p>
              </div>
            </Card>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div 
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
            onClick={closeModal}
        >
          <div 
            className="relative bg-white p-4 rounded-lg max-w-3xl max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
                onClick={closeModal} 
                className="absolute top-2 right-2 text-white bg-gray-800 rounded-full p-1"
            >
              &times;
            </button>
            <img src={selectedImage} alt="Enlarged view" className="rounded-lg" />
          </div>
        </div>
      )}
    </div>
  );
}
