interface Props {
  readonly children: React.ReactNode;
}

export default function ScalingLine({ children }: Props) {
  return <div className="text-sm leading-none">{children}</div>;
}
