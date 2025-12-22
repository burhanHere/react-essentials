import reactCoreConcepts from "../../assets/react-core-concepts.png";
import "./Header.css";

export default function Header() {
  return (
    <header>
      <img src={reactCoreConcepts} alt="React" />
      <h1>React Essentials</h1>
      <p>
        Fundamental React concepts you will need for almost any app are going to
        build!
      </p>
    </header>
  );
}
