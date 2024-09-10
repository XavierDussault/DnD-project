export interface AvatarProps {
  readonly firstName: string;
  readonly lastName: string;
  readonly displayName: string;
}
function Avatar({ firstName, lastName, displayName }: AvatarProps) {
  return (
    <div className="avatar-icon group/avatar">
      <span>{`${firstName[0]}${lastName[0]}`}</span>
      <span className="avatar-tooltip group-hover/avatar:scale-100">
        {displayName}
      </span>
    </div>
  );
}
export default Avatar;
