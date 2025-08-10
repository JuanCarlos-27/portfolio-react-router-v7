import { Button } from '~/shared/buttons/default-button';

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 min-h-[70vh]">
      <h1 className="text-6xl font-extrabold text-blue-400 mb-2">404</h1>
      <h2 className="text-2xl font-semibold text-gray-100 mb-2">Page Not Found</h2>
      <p className="text-gray-400 mb-6 max-w-md">
        Sorry, the page you are looking for does not exist
      </p>
      <Button redirectTo="/" type="primary">
        Go Home
      </Button>
    </div>
  );
};

export default NotFoundPage;
