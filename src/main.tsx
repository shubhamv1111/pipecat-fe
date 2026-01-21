import { StrictMode, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import { ThemeProvider } from '@pipecat-ai/voice-ui-kit';

import type { PipecatBaseChildProps } from '@pipecat-ai/voice-ui-kit';
import {
  ErrorCard,
  FullScreenContainer,
  PipecatAppBase,
  SpinLoader,
} from '@pipecat-ai/voice-ui-kit';

import { App } from './components/App';
import { BackendSelector } from './components/BackendSelector';
import {
  AVAILABLE_TRANSPORTS,
  DEFAULT_TRANSPORT,
  createTransportConfig,
  getBackendUrl,
} from './config';
import type { TransportType } from './config';
import './index.css';

export const Main = () => {
  const [transportType, setTransportType] =
    useState<TransportType>(DEFAULT_TRANSPORT);
  const [showBackendSelector, setShowBackendSelector] = useState(false);
  const [transportConfig, setTransportConfig] = useState(() => 
    createTransportConfig(getBackendUrl())
  );

  // Check if backend URL is already set
  useEffect(() => {
    const storedUrl = localStorage.getItem('backendUrl');
    if (!storedUrl) {
      // No backend URL selected yet, show the selector
      setShowBackendSelector(true);
    }
  }, []);

  const handleBackendSelect = (url: string) => {
    setTransportConfig(createTransportConfig(url));
    setShowBackendSelector(false);
  };

  // Show backend selector if not configured yet
  if (showBackendSelector) {
    return (
      <ThemeProvider defaultTheme="terminal" disableStorage>
        <FullScreenContainer>
          <BackendSelector onSelectBackend={handleBackendSelect} />
        </FullScreenContainer>
      </ThemeProvider>
    );
  }

  const connectParams = transportConfig[transportType];

  return (
    <ThemeProvider defaultTheme="terminal" disableStorage>
      <FullScreenContainer>
        <PipecatAppBase
          connectParams={connectParams}
          transportType={transportType}>
          {({
            client,
            handleConnect,
            handleDisconnect,
            error,
          }: PipecatBaseChildProps) =>
            !client ? (
              <SpinLoader />
            ) : error ? (
              <ErrorCard>{error}</ErrorCard>
            ) : (
              <App
                client={client}
                handleConnect={handleConnect}
                handleDisconnect={handleDisconnect}
                transportType={transportType}
                onTransportChange={setTransportType}
                availableTransports={AVAILABLE_TRANSPORTS}
                onChangeBackend={() => setShowBackendSelector(true)}
              />
            )
          }
        </PipecatAppBase>
      </FullScreenContainer>
    </ThemeProvider>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Main />
  </StrictMode>
);
