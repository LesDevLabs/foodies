import 'modern-normalize/modern-normalize.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import toast from 'react-hot-toast';
import { Provider } from 'react-redux';
import { App } from './app';
import { fetchCurrentUser } from './redux/auth/auth-operations';
import type { ProfileError } from './redux/profile/profile-operations';
import { store } from './redux/store';
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/global.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element "#root" was not found');
}

if (store.getState().auth.token) {
  store
    .dispatch(fetchCurrentUser())
    .unwrap()
    .catch((error: ProfileError) => toast.error(error.message));
}

createRoot(rootElement).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
