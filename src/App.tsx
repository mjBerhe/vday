import { useState } from "react";
import "./App.css";
import catgif from "../public/vday_1.gif";
import { motion } from "motion/react";

const NO_PHRASES = [
  "No",
  "No!",
  "I said no!!",
  "No again!",
  "Nope",
  "no no no",
  "Stop",
  "Stop it!",
  "for real...",
  "I will keep moving",
  "again??",
  "dam...",
  "sad...",
  "AGAIN??",
  "okay jokes over",
  "you can stop trying now...",
  "please?",
  "please stop it",
  "like actually stop...",
  "okay next hover is last one",
  "wow and you still tried...",
  "okay next one is actually last",
  "fuck you",
];

function App() {
  const [noCount, setNoCount] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState<{ x: number; y: number } | null>(null);
  const [isAccepted, setIsAccepted] = useState(false);

  // Moves the button to a random spot on the screen
  const moveButton = () => {
    // We subtract some padding so it doesn't go off-screen
    const randomX = Math.random() * (window.innerWidth - 150);
    const randomY = Math.random() * (window.innerHeight - 50);

    setNoButtonPos({ x: randomX, y: randomY });
    setNoCount(noCount + 1);
  };

  if (isAccepted) {
    return (
      <div className="flex flex-col text-white bg-black h-screen w-screen items-center justify-center">
        <h1 className="mb-8 uppercae font-brand text-3xl text-valentine-pink">
          YES YES YES I LOVE MY GLIZZY
        </h1>
        <img src="/vday_2.gif" alt="celebration" className="w-80 h-auto" />
      </div>
    );
  }

  return (
    <div className="flex flex-col text-white bg-black h-screen w-screen items-center justify-center">
      <div className="mb-8">
        <h1 className="uppercase font-brand text-3xl text-valentine-pink">
          Will you be my Valentine?
        </h1>
      </div>
      <img src={catgif} alt="cat gif" className="w-80 h-auto mt-0" />
      <div className="mt-8 flex gap-x-4 items-center">
        {/* Yes Button: Grows slightly as they fail to click No */}
        <motion.button
          onClick={() => setIsAccepted(true)}
          animate={{
            scale: 1 + noCount * 0.1,
          }}
          whileHover={{ scale: 1.1 + noCount * 0.1 }}
          whileTap={{ scale: 0.9 }}
          className="bg-green-700 px-8 py-3 rounded-lg font-brand font-bold shadow-[0_0_20px_rgba(236,72,153,0.5)]"
        >
          Yes
        </motion.button>
        {/* <button
          onClick={() => setIsAccepted(true)}
          className="bg-green-700 hover:bg-green-400 px-8 py-3 rounded-md font-bold transition-all"
          style={{ transform: `scale(${1 + noCount * 0.2})` }}
        >
          Yes
        </button> */}

        {/* No Button: Becomes absolute when hovered */}
        <motion.button
          onMouseEnter={moveButton}
          onClick={moveButton} // For mobile users who can't "hover"
          animate={{
            top: noButtonPos?.y ?? "auto",
            left: noButtonPos?.x ?? "auto",
            position: noButtonPos ? "absolute" : "relative",
          }}
          // transition={{ type: "spring", stiffness: 100, damping: 10 }}
          className="bg-red-700 px-6 py-3 rounded-md font-brand font-medium"
          // style={
          //   noButtonPos
          //     ? { position: "absolute", top: noButtonPos.y, left: noButtonPos.x }
          //     : { position: "relative" }
          // }
          // className="bg-red-700 px-6 py-3 rounded-md font-bold transition-all duration-200"
        >
          {NO_PHRASES[Math.min(noCount, NO_PHRASES.length - 1)]}
        </motion.button>
      </div>
    </div>
  );
}

export default App;
