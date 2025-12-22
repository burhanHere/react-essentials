type TabButtonProps = {
  children: string;
  isSelected: boolean;
  handelOnClick: () => void;
};

export default function TabButton(props: TabButtonProps) {
  return (
    <li>
      <button
        className={props.isSelected ? "active" : undefined}
        onClick={props.handelOnClick}
      >
        {props.children}
      </button>
    </li>
  );
}
