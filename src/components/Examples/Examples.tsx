import { useState } from "react";
import { CORE_CONCEPTS, EXAMPLES } from "../../data/data";
import TabButton from "../TabButton/TabButton";
import Section from "../Section.tsx/Section";

type ExampleKey = keyof typeof EXAMPLES;

export default function Examples() {
  const [selectedTabContent, updateSelectedTabContent] = useState<ExampleKey>();
  function handelSelect(selection: ExampleKey) {
    updateSelectedTabContent(selection);
  }
  return (
    <Section id="examples" heading="Examples">
      <menu>
        {CORE_CONCEPTS.map((x) => (
          <TabButton
            isSelected={x.title.toLowerCase() === selectedTabContent}
            key={x.title}
            handelOnClick={() =>
              handelSelect(x.title.toLowerCase() as ExampleKey)
            }
          >
            {x.title}
          </TabButton>
        ))}
      </menu>
      {!selectedTabContent && (
        <div id="tab-content">
          <p>Please select a topic.</p>
        </div>
      )}
      {selectedTabContent && (
        <div id="tab-content">
          <h3>{EXAMPLES[selectedTabContent].title}</h3>
          <p>{EXAMPLES[selectedTabContent].description}</p>
          <code>{EXAMPLES[selectedTabContent].code}</code>
        </div>
      )}
    </Section>
  );
}
