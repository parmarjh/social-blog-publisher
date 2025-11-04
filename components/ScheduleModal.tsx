
import React, { useState } from 'react';
import { TIMEZONES } from '../constants';

interface ScheduleModalProps {
    onClose: () => void;
    onSchedule: (date: Date, timezone: string) => void;
    minDate: Date;
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({ onClose, onSchedule, minDate }) => {
    const [scheduleDate, setScheduleDate] = useState(minDate.toISOString().slice(0, 16));
    const [timezone, setTimezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone);

    const handleSchedule = () => {
        const date = new Date(scheduleDate);
        if (date > minDate) {
            onSchedule(date, timezone);
        }
    };
    
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
            <div 
                className="bg-gray-800 border border-gray-700 rounded-xl shadow-2xl w-full max-w-md"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-gray-700">
                    <h2 className="text-xl font-bold text-cyan-400">Schedule Post</h2>
                    <button onClick={onClose} className="p-1 text-gray-400 hover:text-white transition rounded-full hover:bg-gray-700">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="p-6 space-y-4">
                    <p className="text-gray-300">Select a date, time, and timezone to publish your post.</p>
                    <div>
                        <label htmlFor="schedule-datetime" className="block text-sm font-medium text-gray-400 mb-1">
                            Publish Date & Time
                        </label>
                        <input
                            id="schedule-datetime"
                            type="datetime-local"
                            value={scheduleDate}
                            min={minDate.toISOString().slice(0, 16)}
                            onChange={(e) => setScheduleDate(e.target.value)}
                            className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                        />
                    </div>
                    <div>
                        <label htmlFor="schedule-timezone" className="block text-sm font-medium text-gray-400 mb-1">
                            Timezone
                        </label>
                        <select
                            id="schedule-timezone"
                            value={timezone}
                            onChange={(e) => setTimezone(e.target.value)}
                            className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                        >
                            {TIMEZONES.map(tz => (
                                <option key={tz.value} value={tz.value}>{tz.label}</option>
                            ))}
                            {!TIMEZONES.some(tz => tz.value === Intl.DateTimeFormat().resolvedOptions().timeZone) && (
                                <option value={Intl.DateTimeFormat().resolvedOptions().timeZone}>
                                    Your Local Timezone ({Intl.DateTimeFormat().resolvedOptions().timeZone})
                                </option>
                            )}
                        </select>
                    </div>
                </div>
                <div className="flex justify-end p-4 bg-gray-800/50 border-t border-gray-700 rounded-b-xl space-x-2">
                    <button onClick={onClose} className="px-4 py-2 text-sm font-semibold rounded-md bg-gray-600 hover:bg-gray-500 transition">
                        Cancel
                    </button>
                    <button 
                        onClick={handleSchedule}
                        disabled={new Date(scheduleDate) <= minDate}
                        className="px-4 py-2 text-sm font-semibold rounded-md bg-cyan-600 hover:bg-cyan-500 transition disabled:bg-gray-500 disabled:cursor-not-allowed">
                        Confirm Schedule
                    </button>
                </div>
            </div>
        </div>
    );
};