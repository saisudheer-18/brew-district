import { motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';

const ImageModal = ({ imageUrl, alt, onClose }) => {
  if (!imageUrl) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="relative max-w-4xl max-h-[90vh] p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute -top-2 -right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-800 shadow-lg transition-transform hover:scale-110"
          onClick={onClose}
        >
          <FiX className="h-6 w-6" />
        </button>
        <img
          src={imageUrl}
          alt={alt}
          className="w-full h-full object-contain rounded-lg shadow-xl"
        />
      </motion.div>
    </div>
  );
};

export default ImageModal;
