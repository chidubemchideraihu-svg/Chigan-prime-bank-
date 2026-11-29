/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';

export default function App() {
  const [showInstallUI, setShowInstallUI] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowInstallUI(true), 5200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="w-screen h-screen overflow-hidden bg-[#F4F6F8] relative">
      <iframe
        src="/assets/aistudio/Admin_Transaction_Review___Two-Way_Support_Inbox_e9ef666d.html"
        title="CHIGAN PRIME BANK (CPB)"
        className="w-full h-full border-0 block"
      />
      <OfflineIndicator />
      {showInstallUI && <PWAInstallButton />}
    </main>
  );
}
