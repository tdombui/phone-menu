'use client';

import { useState, useRef, useEffect } from 'react';

type CallState = 'idle' | 'ringing' | 'connected' | 'playing';

interface MenuOption {
  number: string;
  label: string;
  audioFile?: string;
  subMenu?: MenuOption[];
}

const menuStructure: MenuOption[] = [
  {
    number: '1',
    label: 'General',
    audioFile: 'HAEA-Welcome-General',
    subMenu: [
      { number: '1', label: 'Latest Update', audioFile: 'HAEA-General-1' },
      { number: '2', label: 'Update Availability', audioFile: 'HAEA-General-2' },
      { number: '3', label: 'Navigation Updater', audioFile: 'HAEA-General-3' },
      { number: '4', label: 'Buy Latest Update', audioFile: 'HAEA-General-4' },
      { number: '5', label: 'Order Status', audioFile: 'HAEA-General-5' },
      { number: '6', label: 'Returns', audioFile: 'HAEA-General-6' },
      { number: '7', label: 'Business Hours', audioFile: 'HAEA-General-7' },
      { number: '8', label: 'Based outside of North America', audioFile: 'HAEA-General-8' },
      { number: '9', label: 'Something Else', audioFile: 'HAEA-General-9' }
    ]
  },
  {
    number: '2',
    label: 'Troubleshooting',
    audioFile: 'HAEA-Welcome-Troubleshooting',
    subMenu: [
      { number: '1', label: 'Non-Navigation Issues', audioFile: 'HAEA-Trouble-1' },
      { number: '2', label: 'Connected Services', audioFile: 'HAEA-Trouble-2' },
      { number: '3', label: 'Navigation Updater DIY', audioFile: 'HAEA-Trouble-3' },
      { number: '4', label: 'Navigation Updater System Requirements', audioFile: 'HAEA-Trouble-4' },
      { number: '5', label: 'Unable to find updates for my vehicle', audioFile: 'HAEA-Trouble-5' },
      { number: '9', label: 'Speak with an Agent', audioFile: 'HAEA-Trouble-6' }
    ]
  }
];

export default function PhoneMenuSimulator() {
  const [callState, setCallState] = useState<CallState>('idle');
  const [currentMenu, setCurrentMenu] = useState<MenuOption[]>(menuStructure);
  const [menuHistory, setMenuHistory] = useState<MenuOption[][]>([]);
  const [displayText, setDisplayText] = useState('Phone Menu Simulator');
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState<'v1' | 'v2'>('v2');
  const [lastPlayedAudio, setLastPlayedAudio] = useState<string>('');
  const audioRef = useRef<HTMLAudioElement>(null);

  const playAudio = async (filename: string) => {
    if (!audioRef.current) return;
    
    setIsPlaying(true);
    setLastPlayedAudio(filename); // Track the last played audio
    
    try {
      // Determine the category based on filename
      let category = 'main';
      if (filename.includes('General') || filename.includes('HAEA-General-')) {
        category = 'general';
      } else if (filename.includes('Troubleshooting') || filename.includes('Trouble-')) {
        category = 'troubleshooting';
      } else if (filename.includes('Welcome-Intro')) {
        category = 'main';
      }
      
      // Try different paths: versioned structure first, then flat structure
      const paths = [
        `/audio/${selectedVersion}/${category}/${filename}`,
        `/audio/${filename}` // Fallback to flat structure
      ];
      const extensions = ['.mp3', '.wav'];
      
      let audioFound = false;
      for (const audioPath of paths) {
        for (const ext of extensions) {
          try {
            const fullPath = `${audioPath}${ext}`;
            console.log(`Attempting to play: ${fullPath}`);
            
            audioRef.current.src = fullPath;
            await audioRef.current.play();
            audioFound = true;
            console.log(`Successfully playing: ${fullPath}`);
            break;
          } catch (e) {
            console.log(`Failed to play: ${audioPath}${ext}`, e instanceof Error ? e.message : String(e));
            // Try next extension
            continue;
          }
        }
        if (audioFound) break;
      }
      
      if (!audioFound) {
        console.warn(`Audio file not found for: ${filename}`);
        // Simulate audio duration for missing files
        setTimeout(() => {
          setIsPlaying(false);
        }, 3000);
        return;
      }
      
      // Listen for audio end to stop playing state
      audioRef.current.onended = () => {
        setIsPlaying(false);
      };
      
    } catch (error) {
      console.error('Error playing audio:', error);
      setIsPlaying(false);
    }
  };

  const handleCall = async () => {
    if (callState === 'idle') {
      setCallState('ringing');
      setDisplayText('Ringing...');
      
      // Simulate ring for 1 second
      setTimeout(async () => {
        setCallState('connected');
        setDisplayText('Connected');
        
        // Play welcome intro message
        setTimeout(async () => {
          setCallState('playing');
          setDisplayText('Playing: Welcome Intro');
          await playAudio('HAEA-Welcome-Intro');
          setCallState('connected');
          setDisplayText('Press 1 for General, 2 for Troubleshooting');
        }, 500);
      }, 1000);
    } else if (callState === 'connected' || callState === 'playing') {
      // Hang up
      setCallState('idle');
      setDisplayText('Phone Menu Simulator');
      setCurrentMenu(menuStructure);
      setMenuHistory([]);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      setIsPlaying(false);
    }
  };

  const handleNumberPress = async (number: string) => {
    if (callState !== 'connected' && callState !== 'playing') return;
    
    // Handle # key based on last played audio
    if (number === '#') {
      // Determine what to play based on the last played audio
      if (lastPlayedAudio.includes('HAEA-General-1') || 
          lastPlayedAudio.includes('HAEA-General-2') || 
          lastPlayedAudio.includes('HAEA-General-3') || 
          lastPlayedAudio.includes('HAEA-General-4') || 
          lastPlayedAudio.includes('HAEA-General-5') || 
          lastPlayedAudio.includes('HAEA-General-6') || 
          lastPlayedAudio.includes('HAEA-General-7') || 
          lastPlayedAudio.includes('HAEA-General-8') || 
          lastPlayedAudio.includes('HAEA-General-9')) {
        // From General options back to General menu
        setCallState('playing');
        setDisplayText('Playing: Welcome General');
        await playAudio('HAEA-Welcome-General');
        setCallState('connected');
        setDisplayText('Press 1 for General, 2 for Troubleshooting');
      } else if (lastPlayedAudio.includes('HAEA-Trouble-1') || 
                 lastPlayedAudio.includes('HAEA-Trouble-2') || 
                 lastPlayedAudio.includes('HAEA-Trouble-3') || 
                 lastPlayedAudio.includes('HAEA-Trouble-4') || 
                 lastPlayedAudio.includes('HAEA-Trouble-5') || 
                 lastPlayedAudio.includes('HAEA-Trouble-6')) {
        // From Troubleshooting options back to Troubleshooting menu
        setCallState('playing');
        setDisplayText('Playing: Welcome Troubleshooting');
        await playAudio('HAEA-Welcome-Troubleshooting');
        setCallState('connected');
        setDisplayText('Press 1 for General, 2 for Troubleshooting');
      } else if (lastPlayedAudio.includes('HAEA-Welcome-General')) {
        // From General menu back to main menu
        setCallState('playing');
        setDisplayText('Playing: Welcome Intro');
        await playAudio('HAEA-Welcome-Intro');
        setCallState('connected');
        setDisplayText('Press 1 for General, 2 for Troubleshooting');
      } else if (lastPlayedAudio.includes('HAEA-Welcome-Troubleshooting')) {
        // From Troubleshooting menu back to main menu
        setCallState('playing');
        setDisplayText('Playing: Welcome Intro');
        await playAudio('HAEA-Welcome-Intro');
        setCallState('connected');
        setDisplayText('Press 1 for General, 2 for Troubleshooting');
      }
      return;
    }
    
    const selectedOption = currentMenu.find(option => option.number === number);
    if (!selectedOption) {
      setDisplayText('Invalid selection. Please try again.');
      return;
    }

    if (selectedOption.subMenu) {
      // Navigate to submenu
      setMenuHistory([...menuHistory, currentMenu]);
      setCurrentMenu(selectedOption.subMenu);
      setDisplayText(`Selected: ${selectedOption.label}`);
      
      // Play submenu audio
      if (selectedOption.audioFile) {
        setCallState('playing');
        await playAudio(selectedOption.audioFile);
        setCallState('connected');
      }
      
      // Show submenu options
      const optionsText = selectedOption.subMenu
        .map(opt => `${opt.number} - ${opt.label}`)
        .join(', ');
      setDisplayText(`Options: ${optionsText}`);
    } else {
      // Play selected option audio
      setCallState('playing');
      setDisplayText(`Playing: ${selectedOption.label}`);
      
      if (selectedOption.audioFile) {
        await playAudio(selectedOption.audioFile);
      }
      
      setCallState('connected');
      setDisplayText('Press 1 for General, 2 for Troubleshooting');
    }
  };

  const handleBack = () => {
    if (menuHistory.length > 0) {
      const previousMenu = menuHistory[menuHistory.length - 1];
      setCurrentMenu(previousMenu);
      setMenuHistory(menuHistory.slice(0, -1));
      setDisplayText('Returned to previous menu');
    }
  };

  const getCallButtonText = () => {
    switch (callState) {
      case 'idle': return 'Call';
      case 'ringing': return 'Ringing...';
      case 'connected': return 'Hang Up';
      case 'playing': return 'Playing...';
      default: return 'Call';
    }
  };

  const getCallButtonColor = () => {
    switch (callState) {
      case 'idle': return 'bg-green-600 hover:bg-green-700';
      case 'ringing': return 'bg-yellow-600 hover:bg-yellow-700';
      case 'connected': return 'bg-red-600 hover:bg-red-700';
      case 'playing': return 'bg-blue-600 hover:bg-blue-700';
      default: return 'bg-green-600 hover:bg-green-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-3xl p-8 shadow-2xl max-w-md w-full">
        {/* Version Selector */}
        <div className="mb-6 text-center">
          <label className="text-white text-sm font-medium mb-2 block">IVR Version:</label>
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => setSelectedVersion('v1')}
              disabled={callState !== 'idle'}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedVersion === 'v1'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              } ${callState !== 'idle' ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              V1
            </button>
            <button
              onClick={() => setSelectedVersion('v2')}
              disabled={callState !== 'idle'}
              className={`px-4 py-2 rounded-md text-xs font-medium transition-colors ${
                selectedVersion === 'v2'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              } ${callState !== 'idle' ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              V2
            </button>
          </div>
        </div>
        {/* Phone Display */}
        <div className="bg-black rounded-2xl p-6 mb-6 text-center">
          <div className="text-white text-sm font-mono min-h-[60px] flex items-center justify-center">
            {displayText}
          </div>
          {isPlaying && (
            <div className="text-green-400 text-sm mt-2 animate-pulse">
              🔊 Playing Audio
            </div>
          )}
        </div>

        {/* Number Pad */}
        <div className="grid grid-cols-3 gap-4 mb-6 justify-items-center">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((number) => (
            <button
              key={number}
              onClick={() => handleNumberPress(number)}
              disabled={callState === 'idle' || callState === 'ringing'}
              className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500 text-white text-2xl font-bold rounded-md h-16 w-16 flex items-center justify-center transition-colors"
            >
              {number}
            </button>
          ))}
        </div>

        {/* Call Button */}
        <div className="flex justify-center mb-4">
          <button
            onClick={handleCall}
            className={`${getCallButtonColor()} text-white text-xl font-bold px-8 py-4 rounded-full transition-colors`}
          >
            {getCallButtonText()}
          </button>
        </div>

        {/* Back Button */}
        {menuHistory.length > 0 && (
          <div className="flex justify-center">
            <button
              onClick={handleBack}
              disabled={callState === 'idle' || callState === 'ringing'}
              className="bg-gray-600 hover:bg-gray-500 disabled:bg-gray-800 disabled:text-gray-500 text-white px-6 py-2 rounded-full transition-colors"
            >
              Back
            </button>
          </div>
        )}

        {/* Current Menu Options Display */}
        {callState === 'connected' && currentMenu.length > 0 && (
          <div className="mt-6 bg-gray-700 rounded-lg p-4">
            <h3 className="text-white font-semibold mb-2">Available Options:</h3>
            <div className="space-y-1">
              {currentMenu.map((option) => (
                <div key={option.number} className="text-gray-300 text-sm">
                  {option.number} - {option.label}
                </div>
              ))}
              {menuHistory.length > 0 && (
                <div className="text-blue-300 text-sm mt-2 border-t border-gray-600 pt-2">
                  # - Go Back
                </div>
              )}
            </div>
          </div>
        )}

        {/* Hidden audio element */}
        <audio ref={audioRef} preload="none" />
      </div>
    </div>
  );
}
