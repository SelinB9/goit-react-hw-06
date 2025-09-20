import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux';
import { store, persistor } from './redux/store'; // store ve persistor burada olmalı
import { PersistGate } from 'redux-persist/integration/react';

createRoot(document.getElementById('root')).render(
  
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  </StrictMode>,
)

/*Redux kurarken, uygulamanın tüm bileşenleri store’a erişebilsin
 diye Provider eklemek gerekiyor. Yani <App />’i
 Provider ve PersistGate ile sarmalıyız. */
 
//todo  Provider → tüm uygulamayı Redux store’a bağlar
//todo  Artık tüm componentler useSelector ve useDispatch ile store’a erişebilir*/
