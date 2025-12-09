import { useNavigate, useLocation } from 'react-router-dom';

export const usePreserveQueryNavigate = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navigateWithQuery = (path) => {
    const currentParams = new URLSearchParams(location.search);
    const newPath = currentParams.toString() 
      ? `${path}?${currentParams.toString()}` 
      : path;
    navigate(newPath);
  };

  return navigateWithQuery;
};

