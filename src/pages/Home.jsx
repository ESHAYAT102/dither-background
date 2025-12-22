import Dither from "../components/Dither";

export default function Home() {
  return (
    <>
      <div style={{ width: "100vw", height: "100vh", position: "absolute" }}>
        <Dither
          waveColor={[0.5, 0.5, 0.5]}
          disableAnimation={false}
          enableMouseInteraction={false}
          mouseRadius={0}
          colorNum={5}
          waveAmplitude={0.3}
          waveFrequency={4}
          waveSpeed={0.08}
        />
      </div>
      ;
    </>
  );
}
