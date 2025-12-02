import AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";

export default function Home() {
  // const sound = new Audio('./assets/lofi.wav');
  // function playSound() {
  //   sound.play();
  // }
  // const [audio, setAudio] = useState(null);
  // useEffect(() => {
  //   setAudio(new Audio("./assets/lofi.wav"));
  // }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24 bg-sky-300">
      <button
        // onClick={playSound}
        className="border-4 rounded-full border-black p-7 text-5xl text-green-800 bg-slate-300"
      >
        Play/Pause
      </button>
      <AudioPlayer
        className="bg-black"
        autoPlay
        loop
        src="./assets/lofi.wav"
        onPlay={(e) => console.log("onPlay")}
        
      />
      <audio controls autoPlay loop>
        <source src="./assets/lofi.wav" type="audio/wav" />
        Your browser does not support the audio element.
      </audio>
    </main>
  );
}
