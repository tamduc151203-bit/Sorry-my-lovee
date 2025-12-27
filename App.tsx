
import React, { useState } from 'react';
import { GameState } from './types.ts';
import Intro from './components/Intro.tsx';
import LoveMeterGame from './components/LoveMeterGame.tsx';
import ApologyGenerator from './components/ApologyGenerator.tsx';
import FinalDecision from './components/FinalDecision.tsx';
import ForgivenScreen from './components/ForgivenScreen.tsx';

const FALLBACK_MESSAGE = `Anh biết là thi thoảng anh lại làm em buồn. Anh thật lòng xin lỗi em bé Lệ Vi. Anh hứa sẽ nghe điện thoại của em, sẽ nhắn tin cho em trước khi ngủ. Đừng giận anh nữa nhé, anh yêu em nhiều lắm!`;

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.INTRO);
  const [nickname, setNickname] = useState('em bé Lệ Vi');
  const [reason, setReason] = useState('');
  const [aiMessage, setAiMessage] = useState(FALLBACK_MESSAGE);

  const handleStart = (name: string, fault: string) => {
    setNickname(name);
    setReason(fault);
    setGameState(GameState.MINI_GAME);
  };

  const handleGameComplete = () => {
    setGameState(GameState.AI_APOLOGY);
  };

  const handleApologyReady = (msg: string) => {
    if (msg) setAiMessage(msg);
    setGameState(GameState.FINAL_DECISION);
  };

  const handleForgive = () => {
    setGameState(GameState.FORGIVEN);
  };

  return (
    <div className="h-screen w-full max-w-md mx-auto relative overflow-hidden bg-gradient-to-b from-pink-100 to-rose-200">
      <main className="h-full w-full flex flex-col items-center justify-center p-6 relative z-10">
        {gameState === GameState.INTRO && <Intro onStart={handleStart} />}
        {gameState === GameState.MINI_GAME && <LoveMeterGame onComplete={handleGameComplete} />}
        {gameState === GameState.AI_APOLOGY && <ApologyGenerator nickname={nickname} reason={reason} onComplete={handleApologyReady} />}
        {gameState === GameState.FINAL_DECISION && <FinalDecision message={aiMessage} onForgive={handleForgive} />}
        {gameState === GameState.FORGIVEN && <ForgivenScreen nickname={nickname} />}
      </main>
    </div>
  );
};

export default App;
