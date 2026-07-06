
const WaveThreads = () => {
    return (
        // <svg
        //     viewBox="0 0 1440 240"
        //     xmlns="http://www.w3.org/2000/svg"
        //     className="w-full h-auto"
        // >
        //     <defs>
        //         <linearGradient id="blueThread" x1="0%" y1="0%" x2="100%" y2="0%">
        //             <stop offset="0%" stopColor="#000000" stopOpacity="0.12" />
        //             <stop offset="50%" stopColor="#000000" stopOpacity="0.5" />
        //             <stop offset="100%" stopColor="#000000" stopOpacity="0.12" />
        //         </linearGradient>
        //     </defs>

        //     {Array.from({ length: 18 }).map((_, i) => {
        //         const y = 50 + i * 6;
        //         return (
        //             <path
        //                 key={i}
        //                 d={`M0,${y} 
        //         C200,${y - 30} 400,${y + 30} 600,${y} 
        //         C800,${y - 30} 1000,${y + 30} 1200,${y} 
        //         C1320,${y - 15} 1400,${y + 15} 1440,${y}`}
        //                 stroke="url(#blueThread)"
        //                 strokeWidth="0.7"
        //                 fill="none"
        //                 opacity={0.25 + i * 0.02}
        //             />
        //         );
        //     })}
        // </svg>

        <svg
      viewBox="0 0 1440 260"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
    >
      <defs>
        {/* Gradient for stroke */}
        <linearGradient id="ropeMain" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#2563eb" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.4" />
        </linearGradient>

        <linearGradient id="ropeSub" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#1d4ed8" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
        </linearGradient>

        {/* Fade mask for disappearing edges */}
        <linearGradient id="fadeMask" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="white" stopOpacity="0" />
          <stop offset="10%" stopColor="white" stopOpacity="1" />
          <stop offset="90%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>

        <mask id="fadeEdges">
          <rect x="0" y="0" width="1440" height="260" fill="url(#fadeMask)" />
        </mask>
      </defs>

      {/* MAIN ROPE CURVES */}
      <g mask="url(#fadeEdges)">
        {Array.from({ length: 8 }).map((_, i) => {
          const y = 70 + i * 25;
          return (
            <g key={i}>
              {/* thick base rope */}
              <path
                d={`M0,${y} 
                C200,${y - 40} 400,${y + 40} 700,${y} 
                C1000,${y - 40} 1200,${y + 40} 1440,${y}`}
                stroke="url(#ropeMain)"
                strokeWidth="6"
                fill="none"
                opacity="0.9"
              />

              {/* twisted strands */}
              <path
                d={`M0,${y + 4} 
                C200,${y - 30} 400,${y + 30} 700,${y + 4} 
                C1000,${y - 30} 1200,${y + 30} 1440,${y + 4}`}
                stroke="url(#ropeSub)"
                strokeWidth="2"
                fill="none"
                opacity="0.8"
              />

              <path
                d={`M0,${y - 4} 
                C200,${y - 50} 400,${y + 50} 700,${y - 4} 
                C1000,${y - 50} 1200,${y + 50} 1440,${y - 4}`}
                stroke="url(#ropeSub)"
                strokeWidth="2"
                fill="none"
                opacity="0.6"
              />
            </g>
          );
        })}
      </g>
    </svg>
    )
}

export default WaveThreads

