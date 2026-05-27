import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSnackbar } from 'notistack';
import { authApi } from '../store/api/authApi.js';
import { logout as clearAuth, setAuthStatus, setUser } from '../store/slices/authSlice.js';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const { user, status } = useSelector((state) => state.auth);

  const login = useCallback(
    async (payload) => {
      dispatch(setAuthStatus('loading'));
      try {
        const data = await authApi.login(payload);
        dispatch(setUser(data.user));
        enqueueSnackbar(`Welcome back, ${data.user.name}`, { variant: 'success' });
        return data.user;
      } catch (error) {
        enqueueSnackbar(error.message, { variant: 'error' });
        throw error;
      } finally {
        dispatch(setAuthStatus('idle'));
      }
    },
    [dispatch, enqueueSnackbar]
  );

  const register = useCallback(
    async (payload) => {
      dispatch(setAuthStatus('loading'));
      try {
        const data = await authApi.register(payload);
        dispatch(setUser(data.user));
        enqueueSnackbar('Account created successfully', { variant: 'success' });
        return data.user;
      } catch (error) {
        enqueueSnackbar(error.message, { variant: 'error' });
        throw error;
      } finally {
        dispatch(setAuthStatus('idle'));
      }
    },
    [dispatch, enqueueSnackbar]
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      dispatch(clearAuth());
      enqueueSnackbar('Signed out', { variant: 'info' });
    }
  }, [dispatch, enqueueSnackbar]);

  return { user, status, isAuthenticated: Boolean(user), login, register, logout };
};
