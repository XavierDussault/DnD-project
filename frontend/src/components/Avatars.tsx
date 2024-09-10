import Avatar from "./Avatar";
import { AttendeeInformations } from "~dtos/dto/member-dto";

export interface AvatarProps {
  readonly users: AttendeeInformations[];
}
function Avatars({ users }: AvatarProps) {
  return (
    <div className="isolate flex -space-x-2">
      {users.map((user) => (
        <Avatar
          key={user.email}
          displayName={user.displayName}
          lastName={user.lastName}
          firstName={user.firstName}
        />
      ))}
    </div>
  );
}
export default Avatars;
