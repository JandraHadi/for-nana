import lily from "./assets/lily.svg";
import corner from "./assets/lily-corner.svg";
import "./LilyBackground.css";

// Falling petals: [left %, size px, fall duration s, start offset s]
const PETALS = [
  [6, 18, 15, -2],
  [19, 13, 19, -11],
  [33, 16, 17, -6],
  [48, 12, 21, -15],
  [62, 17, 16, -9],
  [76, 13, 20, -4],
  [88, 18, 18, -13],
];

// Only two small SVG files, animated with transforms so it stays light.
const LilyBackground = () => (
  <div className="lily-bg" aria-hidden="true">
    <img className="lily-corner lily-corner--tr" src={corner} alt="" />
    <img className="lily-corner lily-corner--bl" src={corner} alt="" />
    <img className="lily-corner lily-corner--br" src={corner} alt="" />
    <img className="lily-single lily-single--a" src={lily} alt="" />
    <img className="lily-single lily-single--b" src={lily} alt="" />
    {PETALS.map(([left, size, duration, delay]) => (
      <span
        key={left}
        className="lily-petal"
        style={{
          left: `${left}%`,
          width: size,
          height: size * 1.5,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        }}
      />
    ))}
  </div>
);

export default LilyBackground;
