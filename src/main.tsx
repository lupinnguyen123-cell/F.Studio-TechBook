import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {MotionConfig} from 'motion/react';
import App from './App.tsx';
import { StatusView } from './components/StatusView';
import './index.css';

// reducedMotion="user": máy bật "Giảm chuyển động" thì bỏ di chuyển/co giãn, chỉ giữ đổi độ mờ.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      {/* /tinh-trang: trang tình trạng tự bảo trì (không có nút trên menu). */}
      {window.location.pathname.replace(/\/$/, '') === '/tinh-trang' ? <StatusView /> : <App />}
    </MotionConfig>
  </StrictMode>,
);
