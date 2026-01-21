import { useEffect } from 'react';

import type { PipecatBaseChildProps } from '@pipecat-ai/voice-ui-kit';
import {
  ConnectButton,
  ConversationPanel,
  EventsPanel,
  UserAudioControl,
} from '@pipecat-ai/voice-ui-kit';

import type { TransportType } from '../config';
import { getBackendUrl } from '../config';
import { TransportSelect } from './TransportSelect';

interface AppProps extends PipecatBaseChildProps {
  transportType: TransportType;
  onTransportChange: (type: TransportType) => void;
  availableTransports: TransportType[];
  onChangeBackend?: () => void;
}

export const App = ({
  client,
  handleConnect,
  handleDisconnect,
  transportType,
  onTransportChange,
  availableTransports,
  onChangeBackend,
}: AppProps) => {
  useEffect(() => {
    client?.initDevices();
  }, [client]);

  const showTransportSelector = availableTransports.length > 1;
  const currentBackendUrl = getBackendUrl();

  const handleChangeBackend = () => {
    if (onChangeBackend) {
      onChangeBackend();
    }
  };

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex items-center justify-between gap-4 p-4">
        <div className="flex items-center gap-4">
          {showTransportSelector ? (
            <TransportSelect
              transportType={transportType}
              onTransportChange={onTransportChange}
              availableTransports={availableTransports}
            />
          ) : (
            <div /> /* Spacer */
          )}
          {/* Backend URL Display and Change Button */}
          <div className="relative flex items-center gap-3 px-4 py-2.5 bg-gray-950 rounded-xl border-2 border-gray-800 shadow-lg group hover:border-cyan-800 transition-all duration-300">
            {/* Gradient glow effect */}
            <div className="absolute -inset-0.5 bg-linear-to-r from-cyan-500 via-emerald-500 to-teal-500 rounded-xl opacity-0 group-hover:opacity-30 blur transition-opacity duration-300"></div>
            
            <div className="relative flex items-center gap-2">
              {/* Animated connection indicator */}
              <div className="relative flex items-center justify-center">
                <div className="absolute w-3 h-3 bg-emerald-500 rounded-full animate-ping opacity-75"></div>
                <div className="relative w-2 h-2 bg-emerald-400 rounded-full shadow-lg shadow-emerald-500/50"></div>
              </div>
              
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-600 uppercase tracking-wider font-bold">Backend</span>
                <span className="text-sm text-gray-200 font-mono">
                  {currentBackendUrl.replace('/start', '').replace('http://', '').replace('https://', '')}
                </span>
              </div>
            </div>
            
            <button
              onClick={handleChangeBackend}
              className="relative ml-2 px-3 py-1.5 text-xs font-bold text-gray-300 hover:text-white bg-gray-800 hover:bg-linear-to-r hover:from-cyan-600 hover:via-emerald-600 hover:to-teal-600 rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center gap-1.5 group/btn shadow-md hover:shadow-lg hover:shadow-emerald-900/50"
              title="Change backend server"
            >
              <svg className="w-3.5 h-3.5 group-hover/btn:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Change</span>
            </button>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <UserAudioControl size="lg" />
          <ConnectButton
            size="lg"
            onConnect={handleConnect}
            onDisconnect={handleDisconnect}
          />
        </div>
      </div>
      <div className="flex-1 overflow-hidden px-4">
        <div className="h-full overflow-hidden">
          <ConversationPanel />
        </div>
      </div>
      <div className="h-96 overflow-hidden px-4 pb-4">
        <EventsPanel />
      </div>
    </div>
  );
};
