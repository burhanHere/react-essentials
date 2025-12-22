import "./App.css";
import CoreConcept from "./components/CoreConcept/CoreConcept.tsx";
import Header from "./components/Header/Header.tsx";
import { CORE_CONCEPTS } from "./data/data.ts";
import Examples from "./components/Examples/Examples.tsx";
import Section from "./components/Section.tsx/Section.tsx";

function App() {
  return (
    <>
      <div>
        <Header />

        <main>
          <Section id="core-concepts" heading="Core Concepts">
            <ul>
              {CORE_CONCEPTS.map((x) => (
                <CoreConcept key={x.title} {...x} />
              ))}
            </ul>
          </Section>
          <Examples />
        </main>
      </div>
    </>
  );
}

export default App;
