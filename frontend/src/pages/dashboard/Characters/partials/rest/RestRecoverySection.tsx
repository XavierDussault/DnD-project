interface Props {
  readonly recoverySources: string[];
  readonly title: string;
}

export default function RestRecoverySection({ recoverySources, title }: Props) {
  return (
    recoverySources.length > 0 && (
      <div className="my-6.25">
        <div className="font-roboto-condensed text-base font-bold uppercase">
          {title}
        </div>
        <div className="my-2.5">{recoverySources.join(", ")}</div>
      </div>
    )
  );
}
