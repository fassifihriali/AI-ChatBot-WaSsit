// function Modal({ isOpen, closeModal, serviceType, serviceData }) {
//   if (!isOpen || !serviceType) return null;
//   const service = serviceData[serviceType];

//   return (
//     <div className="modal">
//       <div className="modal-content">
//         <span
//           className="modal-close"
//           onClick={closeModal}
//         >
//           ×
//         </span>
//         <h2>{service.title}</h2>
//         <div dangerouslySetInnerHTML={{ __html: service.content }} />
//       </div>
//     </div>
//   );
// }

// export default Modal;








// components/Modal.jsx
import { useEffect } from 'react';

function Modal({ isOpen, closeModal, serviceType, serviceData }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'; // Empêche le scroll de la page en arrière-plan
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !serviceType || !serviceData[serviceType]) {
    return null;
  }

  const service = serviceData[serviceType];

  return (
    <div className="modal" onClick={closeModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="modal-close" onClick={closeModal}>&times;</span>
        <h2>{service.title}</h2>
        <div dangerouslySetInnerHTML={{ __html: service.content }} />
      </div>
    </div>
  );
}

export default Modal;