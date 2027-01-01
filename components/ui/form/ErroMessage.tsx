export const ErrorMessage = ({msg=''}: Readonly<{msg?: string}>) => {
  return (
    <span className="text-red-800 text-xs font-semibold italic">
      {msg}
    </span>
  );
}