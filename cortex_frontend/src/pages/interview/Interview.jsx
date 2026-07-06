import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";

import InterviewSpeakCard from "../../components/InterviewSpeakCard"
import InterviewCallMenu from "../../components/InterviewCallMenu"


const Interview = () => {
  const socketRef = useRef(null);
  const speech = useRef(null);
  const recognition = useRef(null);
  const [interviewerSpeaking, setInterviewerSpeaking] = useState(false)
  const [candidateSpeaking, setCandidateSpeaking] = useState(false)
  const [transcripts, setTranscripts] = useState([]);
  const [canSpeak, setCanSpeak] = useState(false);

  const finalTranscriptRef = useRef("");
  const silenceTimer = useRef(null);
  const transcriptRef = useRef(null);
  const interviewEnded = useRef(false);
  const [interviewOngoing, setInterviewOngoing] = useState(null);

  const { id } = useParams();

  const axiosPrivate = useAxiosPrivate();
  const navigate = useNavigate();


  useEffect(() => {
    // ==========================================================================
    // Speech Recognition Setup
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn("Speech Recognition not supported in this browser.");
      return;
    }

    recognition.current = new SpeechRecognition();
    recognition.current.lang = "en-IN";
    recognition.current.interimResults = true;
    recognition.current.continuous = true;

    recognition.current.onresult = (event) => {
      let interimTranscript = "";

      // Clear previous silence timer
      if (silenceTimer.current) { clearTimeout(silenceTimer.current); }

      // Process only new results
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const transcript = result[0].transcript.trim();

        if (result.isFinal) {
          finalTranscriptRef.current += transcript + " ";
        } else {
          interimTranscript += transcript;
        }
      }

      // Update UI
      const fullText = finalTranscriptRef.current + interimTranscript;
      setTranscripts((prev) => {
        const updated = [...prev]; // create new array
        updated[updated.length - 1] = { sender: "User", message: fullText };
        return updated;
      });

      // Silence detection
      silenceTimer.current = setTimeout(() => {
        recognition.current.stop();

        setCandidateSpeaking(false);

        // Use already built final transcript
        const finalMessage = finalTranscriptRef.current.trim();
        if (finalMessage) {
          socketRef.current.send(JSON.stringify({ res: finalMessage }));
          finalTranscriptRef.current = "";
        }
        clearTimeout(silenceTimer.current);
      }, 3000);
    };

    recognition.current.onerror = () => {
      setCanSpeak(false);
      setCandidateSpeaking(false);
    }

    recognition.current.onspeechstart = () => {
      setCandidateSpeaking(true);
    }

    recognition.current.onspeechend = () => {

    }

    recognition.current.onend = () => {
      setCandidateSpeaking(false);
      setCanSpeak(false);
    }
    // ==========================================================================

    // tts setup
    speech.current = new SpeechSynthesisUtterance("");
    speech.current.pitch = 1.2;
    speech.current.rate = 1;
    speech.current.volume = 1;

    speech.current.onstart = () => {
      setInterviewerSpeaking(true);
    }
    speech.current.onend = () => {
      setInterviewerSpeaking(false); // interviewer finished speaking
      if (!interviewEnded.current) {
        setCanSpeak(true);
      }
      else {
        setInterviewOngoing(false);
        setTimeout(() => {
          navigate("/interview/", { viewTransition: true });
        }, 1000);
      }
    }

    speech.current.onerror = (event) => {
      setInterviewerSpeaking(false);
      if (!interviewEnded.current) {
        setCanSpeak(true);
      }
    }
    // ==========================================================================

    // Fetch existing transcript
    const getinterviewTranscript = async (id) => {
      try {
        const response = await axiosPrivate.get(`/interview/getinterviewtranscripts/${id}/`)
        setTranscripts(response.data?.response_data.transcripts || []);
      }
      catch (error) {
        console.error("Error fetching interview transcripts");
      }
    }


    const serverURL = `ws://localhost:8000/ws/interview/${id}/`

    // Connect to backend socket
    socketRef.current = new WebSocket(serverURL);

    socketRef.current.onopen = () => {
      getinterviewTranscript(id);
      setInterviewOngoing(true);
      socketRef.current.send(JSON.stringify({ command: "start" }));
    }

    socketRef.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data?.success) {
          setTranscripts(prev => [...prev, { sender: "AiInterviewer", message: data?.response_data?.ai_message }]);

          if (data?.response_data?.interviewEnded) {
            interviewEnded.current = true;
          }
          playAudio(data?.response_data?.ai_message);
        }
      } catch (err) {
        console.error("Invalid message");
      }
    };

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
      speechSynthesis.cancel();
      recognition.current?.stop();
      if (silenceTimer.current) clearTimeout(silenceTimer.current);
    }

  }, []);


  const playAudio = (message) => {
    speech.current.text = message;
    speechSynthesis.speak(speech.current);

  };

  // start listening to candidate when interviewer finishes speaking
  useEffect(() => {
    if (canSpeak) {
      recognition.current.start();
      setTranscripts(prev => [...prev, { sender: "User", message: "" }]);

      silenceTimer.current = setTimeout(() => {
        recognition.current.stop();
        socketRef.current.send(JSON.stringify({ res: "" }));
        setCanSpeak(false);
      }, 4000);
    }
  }, [canSpeak])

  const scrollToBottom = () => {
    transcriptRef.current.scrollTo({
      top: transcriptRef.current.scrollHeight,
      behavior: "smooth"
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [transcripts]);

  useEffect(() => {
    if (interviewOngoing === false) {
      setTimeout(() => {
        navigate("/interview/", { viewTransition: true });
        
      }, 500);
    }
  }, [interviewOngoing])


  return (
    <div className='h-screen flex items-center justify-center'>
      <div className='h-[98%] w-[98%] bg-white border-2 border-gray-300 rounded-lg p-4 flex flex-col shadow-xl space-y-4'>

        {/* Speaker Section */}
        <div className='flex flex-row gap-5 h-[30%]'>
          <InterviewSpeakCard name="Interviewer" active={interviewerSpeaking} speaking={interviewerSpeaking} />
          <InterviewSpeakCard name="You" active={canSpeak} speaking={candidateSpeaking} />
        </div>

        {/* Transcript Area */}
        <div className="bg-gray-50 rounded-lg grow border border-gray-200 p-2 shadow-inner">
          <div ref={transcriptRef} className="overflow-y-auto border border-zinc-50 rounded-lg p-4 bg-zinc-100 h-122 custom-scroll">
            {transcripts.length > 0 ? (
              transcripts.map((transcript, index) => (
                <div key={index} className="mb-4">
                  <div className={`flex ${transcript.sender === 'AiInterviewer' ? 'justify-start' : 'justify-end'}`}>
                    <div className={`p-3 rounded-lg border-2 ${transcript.sender === 'AiInterviewer' ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200'} max-w-3xl min-w-40`}>
                      <p className="text-xs font-medium mt-1">{transcript.sender}</p>
                      <p className="text-gray-800 text-xs">{transcript.message}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No transcripts available.</p>
            )}
          </div>
        </div>

        {/* Call Controls */}
        <InterviewCallMenu startTimer={interviewOngoing} setInterviewOngoing={setInterviewOngoing} />

      </div>
    </div>
  )
}

export default Interview