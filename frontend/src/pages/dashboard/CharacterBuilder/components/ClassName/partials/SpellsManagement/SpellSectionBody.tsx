interface Props {
  readonly children?: JSX.Element;
}

export default function SpellSectionBody({ children = undefined }: Props) {
  return <div>{children}</div>;
}
