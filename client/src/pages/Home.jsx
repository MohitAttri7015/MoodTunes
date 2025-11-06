import React, { useEffect, useRef, useState, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import { OrbitControls, Environment, useGLTF, Html } from "@react-three/drei";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { motion } from "framer-motion";
import axios from 'axios';
import * as faceapi from "face-api.js";
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader';


useGLTF.preload("/models/head.glb");

const API_BASE = import.meta.env.VITE_API_URL;


const handleLogout = async () => {
  try {
    const res = await axios.get(`${API_BASE}/api/auth/logout`, { withCredentials: true });
    window.location.href = '/';
  } catch (err) {
    console.error("Logout failed:", err.message);
  }
};


const HeadModel = React.memo(() => {
  const dracoLoader = useMemo(() => {
    const loader = new DRACOLoader();
    loader.setDecoderPath('/draco/');
    return loader;
  }, []);
  const { scene } = useGLTF("/models/head.glb", true, dracoLoader);
  const ref = useRef();



  // Idle rotation
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.2;
  });

  return <primitive ref={ref} object={scene} scale={0.8} position={[0, -1, 0]} />;
})





const Home = () => {
  const navigate = useNavigate();

  const videoRef = useRef(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [detectionStarted, setDetectionStarted] = useState(false);
  const [emotion, setEmotion] = useState("");


  //Load face detection models
  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "/models";
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
      setModelsLoaded(true);
      console.log("FaceApi model is loaded");
    };
    loadModels();
  }, []);


  // Start detection
  const startDetection = async () => {
    if (!modelsLoaded) return alert("Models not loaded");
    setEmotion("");
    setDetectionStarted(true);

    //Access webcam
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
    videoRef.current.play();


    //Detect once
    const detection = await new Promise(async (resolve) => {
      const interval = setInterval(async () => {
        const detections = await faceapi
          .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
          .withFaceExpressions();

        if (detections && detections.expressions) {
          //Stop detection
          clearInterval(interval);
          videoRef.current.pause();
          setDetectionStarted(false);

          const tracks = stream.getTracks();
          tracks.forEach((track) => track.stop());

          //Get max emotions
          const exp = detections.expressions;
          const maxEmotion = Object.keys(exp).reduce((a, b) => (exp[a] > exp[b] ? a : b));
          setEmotion(maxEmotion);
          sessionStorage.setItem("mood", JSON.stringify({ mood: maxEmotion }));
          resolve(maxEmotion);
        }
      }, 100);
    });
  };




  return (
    <div className="min-h-screen bg-white text-black flex flex-col justify-between overflow-hidden">


      <video
        src="/analize-vid.mp4"
        loop
        muted
        autoPlay
        playsInline
        className={`absolute z-[9999] top-0 left-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${detectionStarted ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
      />
      <video ref={videoRef} width={720} height={560} style={{ display: "none" }} />

      <nav className="flex justify-end items-center px-12 py-10  z-[999]">
        <div className="flex gap-4">
          <div onClick={handleLogout} className="px-6 py-2 bg-black text-white border-[1px] border-gray-700 hover:bg-white hover:text-black rounded-full hover:opacity-90 transition text-[12px] cursor-pointer">
            Logout
          </div>
        </div>
      </nav>

      <main className={`w-full flex flex-col items-start justify-between flex-grow px-8 py-10 gap-10 relative transition-all duration-700 ease-in-out ${detectionStarted ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}>
        {/* LEFT TEXT SECTION */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="md:w-1/3 text-center md:text-left space-y-4"
        >
          <h2 className="text-[3rem]   leading-tight">
            MOOD SEARCH <br /> ENGINE
          </h2>
          <p className="text-gray-400 text-[0.8rem]">
            Discover your real-life look-alike powered by next-gen AI.
          </p>
        </motion.div>

        {/* 3D MODEL */}
        <div className="w-full h-screen absolute translate-y-[-50%] translate-x-[-50%] top-[50%] left-[50%]">
          <Canvas camera={{ position: [0, 0, 3] }} className="w-full h-screen absolute translate-y-[-50%] translate-x-[-50%] top-[25%] left-[50%]">
            <ambientLight intensity={0.5} />
            <directionalLight position={[3, 3, 3]} />
            <Suspense fallback={<Html center>
              <h1>Loading....</h1>
            </Html>}>
              <HeadModel />
            </Suspense>


            <OrbitControls
              enableZoom={false}        // Disable zooming
              minPolarAngle={Math.PI / 2}  // Lock vertical rotation (down)
              maxPolarAngle={Math.PI / 2}  // Lock vertical rotation (up)
            />

            <Environment preset="studio" />
          </Canvas>
        </div>


        {/* ---------- START BUTTON ---------- */}
        <footer className="flex justify-between items-end w-full">
          <div className="z-[999] flex gap-[20px]">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-black text-white border-[1px] border-gray-700 hover:bg-white hover:text-black rounded-full hover:opacity-90 transition text-[12px] cursor-pointer"
              onClick={startDetection}
            >
              Start
            </motion.div>

            {emotion && (
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/music'}
                className="px-10 py-4 bg-white text-black border-[1px] border-gray-700 hover:bg-black hover:text-white rounded-full hover:opacity-90 transition text-[12px] cursor-pointer"
              >
                See Music
              </motion.div>
            )}
          </div>

          {/* RIGHT TEXT SECTION */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}

          >
            <div className=" flex gap-8">
              <h2 className="text-5xl leading-tight text-left">
                FOR REAL
              </h2>
              <p className="text-gray-400 text-[10px] w-[200px] h-fit">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque facilis laborum, animi similique architecto suscipit distinctio rerum ad.</p>
            </div>
            <h2 className="text-6xl leading-tight text-left">
              LIFE LOOK-ALIKES
            </h2>
          </motion.div>
        </footer>

      </main>


      {/* VIDEO FEED (hidden) */}


      {/* EMOTION DISPLAY */}
      {emotion && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-3 rounded-full text-lg">
          Detected Emotion: {emotion}
        </div>
      )}
    </div>
  )
}

export default Home