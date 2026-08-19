export function handleKeyboardEvent(
  e: React.KeyboardEvent,
  action?: () => void,
) {
  if (e.key === "Enter" || e.key === " ") {
    e.stopPropagation();
    e.preventDefault();
    if (action) {
      action();
    }
  }
}
