import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  id: string;
  heading: string;
};
export default function Section(props: SectionProps) {
  return (
    <section id={props.id}>
      <h2>{props.heading}</h2>
      {props.children}
    </section>
  );
}
