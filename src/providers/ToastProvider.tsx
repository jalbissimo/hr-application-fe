import { ToastContainer } from 'react-toastify';

export default function ToastProvider() {
  return (
    <ToastContainer
      position="bottom-center"
      autoClose={4000}
      draggable={false}
      style={{ width: 'auto' }}
      closeButton={false}
    />
  );
}
