import { useSelector } from 'react-redux';
import { selectSignInAuth } from '../store/features/gestionUtilisateurs/gestionUsersSlice';

const useToken = () => {
  const {data:authData} = useSelector(selectSignInAuth);
  
  const getAuthHeaders = () => {
    if (!authData?.access) {
      return {};
    }
    
    return {
      'Authorization': `Bearer ${authData.access}`,
      'Content-Type': 'application/json',
    };
  };

  const getRefreshHeaders = () => {
    if (!authData?.refresh) {
      return {};
    }
    
    return {
      'Authorization': `Bearer ${authData.refresh}`,
      'Content-Type': 'application/json',
    };
  };

  const isAuthenticated = () => {
    return authData?.access;
  };

  const getUserRole = () => {
    return authData?.role || null;
  };

  const isFreelancer = () => {
    return authData?.role === 'FREELANCER';
  };

  const getUserId = () => {
    try {
      if (authData?.access) {
        const payload = JSON.parse(atob(authData.access.split('.')[1]));
        return payload.user_id || null;
      }
    } catch (error) {
      console.error('Error decoding token:', error);
    }
    return null;
  };

  return {
    accessToken: authData?.access || null,
    refreshToken: authData?.refresh || null,
    role: authData?.role || null,
    authData,
    getAuthHeaders,
    getRefreshHeaders,
    isAuthenticated,
    getUserRole,
    isFreelancer,
    getUserId,
  };
};

export default useToken;