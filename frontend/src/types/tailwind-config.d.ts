declare module "tailwindcss/lib/util/color" {
  const parseColor = (value: string): { color: string[] } => {};
  export { parseColor };
}

declare module "tailwind-config" {
  const config: Config;
  export default config;
}
