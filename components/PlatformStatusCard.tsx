import React, { useState, useEffect, useRef } from 'react';
import type { PostStatus } from '../types';
import { CheckCircleIcon, XCircleIcon, ClockIcon, PaperAirplaneIcon } from './icons/StatusIcons';

interface PlatformStatusCardProps {
  platform: string;
  icon: React.ReactNode;
  statusInfo: {
    status: PostStatus;
    message: string;
  };
}

const statusStyles: Record<PostStatus, {
  borderColor: string;
  icon: React.ReactNode;
  iconColor: string;
  textColor: string;
}> = {
  idle: {
    borderColor: 'border-gray-600',
    icon: <PaperAirplaneIcon />,
    iconColor: 'text-gray-400',
    textColor: 'text-gray-400',
  },
  posting: {
    borderColor: 'border-blue-500',
    icon: <ClockIcon />,
    iconColor: 'text-blue-400 animate-spin',
    textColor: 'text-blue-400',
  },
  success: {
    borderColor: 'border-green-500',
    icon: <CheckCircleIcon />,
    iconColor: 'text-green-400',
    textColor: 'text-green-400',
  },
  failed: {
    borderColor: 'border-red-500',
    icon: <XCircleIcon />,
    iconColor: 'text-red-400',
    textColor: 'text-red-400',
  },
};

const statusFlashColors: Record<PostStatus, string> = {
    idle: '107, 114, 128', // gray-500
    posting: '96, 165, 250', // blue-400
    success: '74, 222, 128', // green-400
    failed: '248, 113, 113', // red-400
};

export const PlatformStatusCard: React.FC<PlatformStatusCardProps> = ({ platform, icon, statusInfo }) => {
  const styles = statusStyles[statusInfo.status];
  const prevStatusRef = useRef<PostStatus>(statusInfo.status);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Animate only on a status change, not on initial render or if status is idle
    if (prevStatusRef.current !== statusInfo.status && statusInfo.status !== 'idle') {
        setAnimate(true);
        const timer = setTimeout(() => setAnimate(false), 700); // duration of animation
        
        return () => clearTimeout(timer);
    }
    // Update the ref after the effect runs
    prevStatusRef.current = statusInfo.status;
  }, [statusInfo.status]);

  const flashColor = statusFlashColors[statusInfo.status];

  return (
    <div 
      className={`bg-gray-900/70 p-4 rounded-lg border-2 ${styles.borderColor} flex flex-col items-center text-center transition-all duration-300 ${animate ? 'status-flash-animation' : ''}`}
      style={{ '--flash-color': flashColor } as React.CSSProperties}
    >
      <div className="w-10 h-10 mb-3 text-gray-300">{icon}</div>
      <h3 className="text-lg font-semibold text-white">{platform}</h3>
      <div className="flex items-center mt-3 space-x-2">
        <div className={`w-5 h-5 ${styles.iconColor}`}>
            {styles.icon}
        </div>
        <p className={`text-sm font-medium ${styles.textColor}`}>{statusInfo.message}</p>
      </div>
    </div>
  );
};